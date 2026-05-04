export interface CharacterAnalysisRequest {
  maxCharacterLimit: number;
  text: string;
  caseSensitive: boolean;
  characterToAnalyze: string;
}

export interface CharacterAnalysisResponse {
  character: string;
  count: number;
  message: string;
}

export async function analyzeCharacter(
  request: CharacterAnalysisRequest,
): Promise<CharacterAnalysisResponse> {
  const response = await fetch("http://localhost:8080/api/question1/analyze", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Bir hata oluştu.");
  }

  return data;
}
