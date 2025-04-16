"use server"

import { groq } from "@ai-sdk/groq"
import { generateText } from "ai"

type CaseDetails = {
  caseType: string
  district: string
  disputeAmount?: string
  caseDescription: string
  additionalDetails?: string
}

type FeeCalculation = {
  baseFee: number
  additionalFees: { name: string; amount: number }[]
  totalFee: number
  explanation: string
  insights: string
}

export async function calculateCourtFee(caseDetails: CaseDetails): Promise<FeeCalculation> {
  try {
    // Create a detailed prompt for the AI
    const prompt = `
You are an expert legal consultant specializing in Indian court fee calculations. Based on the following case details, calculate the appropriate court fees according to current Indian legal standards and fee structures.

Case Type: ${caseDetails.caseType}
District/Jurisdiction: ${caseDetails.district}
Amount in Dispute: ${caseDetails.disputeAmount || "Not specified"}
Case Description: ${caseDetails.caseDescription}
Additional Details: ${caseDetails.additionalDetails || "None provided"}

Please provide a detailed breakdown of court fees in the following JSON format:
{
  "baseFee": [base filing fee in INR as a number],
  "additionalFees": [
    {"name": [fee name], "amount": [amount in INR as a number]},
    ...
  ],
  "totalFee": [total fee in INR as a number],
  "explanation": [brief explanation of how fees were calculated],
  "insights": [detailed analysis of the case, potential legal strategies, and any relevant legal precedents or statutes that might affect the case]
}

Ensure all monetary values are numbers (not strings) and are in Indian Rupees (INR). Base your calculations on the most current fee structures for the specified district and case type. If the dispute amount is provided, factor this into your calculations as appropriate for the case type.
`

    // Generate the response using Groq
    const { text } = await generateText({
      model: groq("llama3-70b-8192"),
      prompt,
      temperature: 0.2,
      maxTokens: 2000,
    })

    // Extract the JSON response
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      throw new Error("Failed to parse AI response")
    }

    const jsonResponse = JSON.parse(jsonMatch[0])

    // Validate the response structure
    if (!jsonResponse.baseFee || !jsonResponse.additionalFees || !jsonResponse.totalFee) {
      throw new Error("Invalid response format from AI")
    }

    return {
      baseFee: Number(jsonResponse.baseFee),
      additionalFees: jsonResponse.additionalFees.map((fee: any) => ({
        name: fee.name,
        amount: Number(fee.amount),
      })),
      totalFee: Number(jsonResponse.totalFee),
      explanation: jsonResponse.explanation,
      insights: jsonResponse.insights,
    }
  } catch (error) {
    console.error("Error calculating court fee:", error)
    throw new Error("Failed to calculate court fee")
  }
}
