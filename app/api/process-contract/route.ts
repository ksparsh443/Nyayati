import { type NextRequest, NextResponse } from "next/server"
import { GoogleGenerativeAI } from "@google/generative-ai"

// Initialize Google AI with API key
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY || "")

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json({ success: false, error: "No file provided" }, { status: 400 })
    }

    const validTypes = ["image/jpeg", "image/png", "image/jpg", "application/pdf"]
    if (!validTypes.includes(file.type)) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid file type. Please upload a PDF, JPG, or PNG file.",
        },
        { status: 400 },
      )
    }

    // Simulated OCR text for now
    const ocrText =
      "This is a simulated contract between Party A and Party B, dated January 1, 2023. The contract involves the delivery of services worth $10,000 with a completion date of December 31, 2023. Payment terms are net 30 days."

    // Updated prompt to force JSON response
    const prompt = `
Analyze the following contract and respond **only with a JSON object** in the specified format.
Do not include any explanation, markdown, or text outside the JSON structure.

Contract Text:
"${ocrText}"

Return JSON only in this format:

{
  "summary": "Brief summary of the contract",
  "parties": ["Party 1", "Party 2"],
  "dates": [{"description": "Description", "date": "YYYY-MM-DD"}],
  "risks": ["Risk 1", "Risk 2"],
  "compliance": ["Compliance issue 1"],
  "recommendations": ["Recommendation 1", "Recommendation 2"]
}
    `

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" }) // Corrected model
    const result = await model.generateContent(prompt)
    const response = await result.response
    const responseText = response.text().trim()

    // Debug raw response (optional)
    console.log("Raw Gemini Response:", responseText)

    // Extract JSON using safe pattern
    const jsonMatch = responseText.match(/{[\s\S]*}/)
    let analysisResult

    try {
      if (jsonMatch) {
        analysisResult = JSON.parse(jsonMatch[0])
      } else {
        throw new Error("No valid JSON found")
      }
    } catch (err) {
      console.error("JSON parse error:", err)
      analysisResult = {
        summary: "AI returned unstructured or invalid JSON response.",
        parties: ["Unknown"],
        dates: [{ description: "Unknown", date: "Unknown" }],
        risks: ["Unable to determine risks"],
        compliance: ["Unable to determine compliance issues"],
        recommendations: ["Unable to provide recommendations"],
      }
    }

    return NextResponse.json({
      success: true,
      fileName: file.name,
      fileType: file.type,
      fileSize: file.size,
      ocrText,
      analysisResult,
      rawGeminiResponse: responseText, // optional: useful for debugging in frontend
    })
  } catch (error) {
    console.error("Contract processing error:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error occurred",
      },
      { status: 500 },
    )
  }
}
