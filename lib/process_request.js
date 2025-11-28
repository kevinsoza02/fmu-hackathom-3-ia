export async function process_request(ai, inputData, config) {
  try {
    const model = "gemini-2.5-pro";

    const contents = [
      {
        role: "user",
        parts: [
          {
            text: JSON.stringify(inputData)
          }
        ]
      }
    ];

    const response = await ai.models.generateContent({
      model,
      config,
      contents
    });

    let rawText = response.text;

    if (!rawText && response.candidates && response.candidates.length > 0) {
      rawText = response.candidates[0].content.parts[0].text;
    }

    if (!rawText) return false, new Error("Resposta vazia da IA.");

    const cleanedText = rawText.replace(/```json|```/g, "").trim();
    return true, JSON.parse(cleanedText);
  } catch (error) {
    return false, error
  }
}
