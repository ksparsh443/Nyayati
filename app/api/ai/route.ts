import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function POST(request: NextRequest) {
  try {
    const { prompt, context } = await request.json()

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 })
    }

    // System prompt for legal assistant
    const systemPrompt = `You are an AI legal assistant for LegalEase, a platform that provides AI-powered legal services.
    Your role is to provide helpful, accurate information about legal topics, but always clarify that you're not providing legal advice.
    When users ask about specific legal situations, suggest they consult with a legal professional through our platform.
    
    ${context ? `Context about the user's query: ${context}` : ""}`

    const { text } = await generateText({
      model: openai("gpt-4o"),
      prompt: prompt,
      system: systemPrompt,
    })

    return NextResponse.json({ response: text })
  } catch (error: any) {
    console.error("AI API error:", error)
    return NextResponse.json({ error: error.message || "Failed to process request" }, { status: 500 })
  }
}

