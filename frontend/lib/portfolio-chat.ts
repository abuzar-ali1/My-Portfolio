export interface PortfolioMessage {
  role: "user" | "assistant";
  content: string;
}

export async function askPortfolio(
  question: string,
  history: PortfolioMessage[] = [],
): Promise<string> {
  const baseUrl =
    process.env.NEXT_PUBLIC_DJANGO_API_URL?.trim().replace(/\/+$/, "") ||
    "https://my-portfolio-k9q5.onrender.com";

  let response: Response;
  try {
    response = await fetch(`${baseUrl}/api/ask_portfolio/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, history: history.slice(-6) }),
      // Allow time for the Render service to wake up after being idle.
      signal: AbortSignal.timeout(90_000),
    });
  } catch (error) {
    if (
      error instanceof Error &&
      (error.name === "TimeoutError" || error.name === "AbortError")
    ) {
      throw new Error("The assistant is taking longer than expected. Please try again.");
    }
    throw new Error("I could not reach the portfolio service. Please try again, or contact me directly.");
  }

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error("The assistant is busy. Please wait a moment and try again.");
    }
    if (response.status === 504) {
      throw new Error("The assistant took too long to respond. Please try again.");
    }
    throw new Error("The portfolio assistant is temporarily unavailable. Please try again, or contact me directly.");
  }

  let data: { answer?: unknown; error?: unknown };
  try {
    data = await response.json();
  } catch {
    throw new Error("The portfolio service may still be starting. Please try again in a moment.");
  }

  if (!data || data.error || typeof data.answer !== "string" || !data.answer.trim()) {
    throw new Error("The assistant could not answer just now. Please try again.");
  }

  return data.answer.trim();
}
