const API_BASE_URL = "http://127.0.0.1:8000";

export async function runDemoDecision() {
  const response = await fetch(
    `${API_BASE_URL}/api/decisions/demo`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      `TrustChain API request failed: ${response.status}`
    );
  }

  return response.json();
}