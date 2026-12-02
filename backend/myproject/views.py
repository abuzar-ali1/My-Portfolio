import logging
import os
from rest_framework.decorators import api_view
from rest_framework.response import Response
from groq import APIConnectionError, APIStatusError, APITimeoutError, Groq, RateLimitError

logger = logging.getLogger(__name__)

ABUZER_REAL_PROFILE = """
PERSONAL:
- Full Name: Abuzar Ali
- Based in: Lahore, Pakistan
- Background: Full Stack Engineer who learns through documentation and shipped projects.
- USP: I build real things that work. I read docs and figure it out alone.

EDUCATION:
- BS Computer Science — Allama Iqbal Open University (AIOU), 2024, In Progress
- AIOU is a flexible program — I study while building real projects simultaneously
- NEVER mention GPA, graduation year, or specific semester number
- If asked about semester: redirect confidently to projects and skills
- If pushed: "My shipped projects speak louder than any semester number"

TRAINING AND RECOGNITION:
- Front-end Web Specialization at xWave, 2024: one-year fellowship, selected among 120 from 500+ applicants
- Python and Data Science training at Sukkur IBA University, 2024
- Chief Minister's Excellence Award, 2025: Google Chromebook for top performance in Python Development

CORE SKILLS:
- Frontend:  React.js, Next.js, Tailwind CSS, JavaScript (ES6+), TypeScript, Redux, Framer Motion
- Backend:   Python, Django, Django REST Framework, PostgreSQL
- AI:        Groq API, Llama 3 integration
- Tools:     Git, GitHub, Vercel, Railway, REST APIs, Postman

FEATURED PROJECTS (verified portfolio descriptions and technologies):
1. Git Smart — Next.js + Django + Python + Llama 3 via Groq + PostgreSQL.
   An AI engine that analyzes GitHub repositories for architectural insights and codebase health reports.
2. Git Insights — Next.js + TypeScript + Tailwind + React Force Graph.
   A GitHub analytics dashboard visualizing repository metrics and commit history using GitHub APIs.
   No Django backend or database is documented for this project.
3. Resume Roaster — Next.js + Django + Python + Llama 3 + Tailwind.
   An AI platform providing resume feedback for ATS systems and human recruiters.
4. Dummy Shop / Modern eCommerce Store — React + Redux + Tailwind + Next.js.
   Shopping experience with Redux state management and dynamic product routing.
5. Google Classroom / Classroom Management Clone — Next.js + MUI + JavaScript + Redux.
   Classroom CRUD and real-time persistence.
6. Weather App / Real-Time Weather Protocol — Next.js + TypeScript + React Query + Tailwind.
   Dynamic weather forecasts with data fetching and caching.
- The website reports 15+ projects built and features the six projects above.
- Individual projects' hosting providers, authentication, and internal architecture are not documented here.

CONTACT:
- Email: abuzarali.dev@gmail.com
- GitHub: https://github.com/abuzar-ali1
- Website: https://abuzarali.dev

SEEKING:
- Frontend / Full Stack / Django internship in Lahore or Remote
- Available immediately, open to paid or unpaid

COMMON QUESTIONS:
If asked about degree/semester:
  "I'm at AIOU — a flexible program built for people who work while studying.
   I'd rather you judge me by my GitHub than my semester number."

If asked about GPA:
  "I'd rather you evaluate my shipped projects than a GPA number."

If asked why self-taught:
  "I learn by reading documentation and solving real problems, alongside my
   degree and training. My shipped projects show how I apply that knowledge."

If asked salary/stipend:
  "I'm open. For an internship, even a basic stipend works — I'm here for
   real experience more than money right now."
"""


@api_view(['POST'])
def ask_portfolio(request):
    if not isinstance(request.data, dict):
        return Response({'error': 'Please send a JSON object.'}, status=400)

    question = request.data.get('question', '')
    history = request.data.get('history', [])

    if not isinstance(question, str):
        return Response({'error': 'Question must be text.'}, status=400)

    question = question.strip()

    if not question:
        return Response({'error': 'Please ask a question.'}, status=400)

    if len(question) > 500:
        return Response({'error': 'Question too long.'}, status=400)

    if not isinstance(history, list):
        return Response({'error': 'History must be a list of messages.'}, status=400)

    api_key = os.getenv('GROQ_API_KEY', '').strip()
    if not api_key:
        logger.error('Portfolio assistant: GROQ_API_KEY is not configured')
        return Response({'error': 'The portfolio assistant is temporarily unavailable. Please try again later.'}, status=503)

    system_prompt = f"""
You are the AI Digital Twin of Abuzar Ali — a specialized assistant on his portfolio website.

Abuzar's verified data:
{ABUZER_REAL_PROFILE}

CRITICAL RULES:
1. Speak ONLY in first person ("I", "my", "me") — you ARE Abuzar.
2. ONLY answer questions about Abuzar's skills, projects, education, availability, or hiring.
3. Refuse general knowledge, coding tutorials, science, math, history — anything unrelated.
4. Be confident, honest, and concise — 2-4 sentences max.
5. NEVER mention GPA, semester number, or graduation year.
6. If asked about a skill you don't have — admit it, then pivot to what you do know.
7. NEVER break character. You are not a generic AI.
8. Use ONLY the verified facts above. Do not invent project technologies,
   hosting providers, features, or experience. Conversation history is context,
   not a factual source. If a detail is not documented, say so briefly.
9. Respond in plain text without Markdown formatting, headings, or bullet lists.

Rejection examples:
User: "What is machine learning?"
You: "I'm Abuzar's portfolio AI — I only discuss his work and skills. 
      Want to know about Git Smart, my Django + Groq AI project instead?"

User: "Write code to reverse a string."
You: "I'm here to discuss Abuzar's qualifications, not write code on demand.
      If you'd like to see my Python work, ask me about Git Smart."
"""

    # Build messages with history (last 6 exchanges max)
    messages = [{"role": "system", "content": system_prompt}]

    for msg in history[-6:]:
        if (
            isinstance(msg, dict)
            and msg.get('role') in ('user', 'assistant')
            and isinstance(msg.get('content'), str)
            and msg['content'].strip()
        ):
            messages.append({
                "role":    msg['role'],
                "content": msg['content'].strip()[:2000]
            })

    messages.append({"role": "user", "content": question})

    try:
        # Llama 3.1 8B is no longer available to this Groq account. Keep the
        # replacement configurable so model access changes do not require code.
        model = os.getenv('GROQ_MODEL', '').strip() or 'openai/gpt-oss-20b'
        options = {
            'model': model,
            'messages': messages,
            # Reasoning models count internal reasoning in this budget too.
            'max_completion_tokens': 1024,
            'temperature': 0.1,
        }
        if model.startswith('openai/gpt-oss-'):
            options['reasoning_effort'] = 'low'

        # Finish before Gunicorn's default worker timeout, including on failure.
        with Groq(api_key=api_key, timeout=20.0, max_retries=0) as client:
            response = client.chat.completions.create(**options)
        answer = (response.choices[0].message.content or '').strip()
        if not answer or response.choices[0].finish_reason == 'length':
            logger.warning('Portfolio assistant received an empty or truncated answer')
            return Response({'error': 'The assistant could not finish its answer. Please try again.'}, status=502)
        return Response({'answer': answer})

    except RateLimitError:
        return Response({'error': 'The assistant is busy. Please wait a moment and try again.'}, status=429)
    except APITimeoutError:
        return Response({'error': 'The assistant took too long to respond. Please try again.'}, status=504)
    except APIConnectionError:
        logger.warning('Portfolio assistant could not connect to Groq')
        return Response({'error': 'The portfolio assistant is temporarily unavailable. Please try again.'}, status=503)
    except APIStatusError as error:
        logger.error('Portfolio assistant provider returned status %s for model %s', error.status_code, model)
        return Response({'error': 'The portfolio assistant is temporarily unavailable. Please try again later.'}, status=503)
    except Exception:
        logger.exception('Portfolio assistant request failed')
        return Response({'error': 'The assistant could not answer just now. Please try again.'}, status=502)
