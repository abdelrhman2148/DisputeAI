import { GoogleGenAI } from "@google/genai";
import { Case, ReasonCode } from "../types";

// Initialize Gemini Client
// Note: In a real production app, this call would happen on the backend to protect the API key.
// Since this is a client-side demo, we use the env var directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateDefense = async (caseData: Case): Promise<string> => {
  const modelId = "gemini-3-flash-preview"; 

  const prompt = `
    You are an expert chargeback analyst specializing in winning disputes for e-commerce merchants.
    
    Task: Write a formal, persuasive chargeback rebuttal letter for the following case.
    
    Case Details:
    - Order ID: ${caseData.orderId}
    - Amount: $${caseData.amount}
    - Customer Name: ${caseData.customerName}
    - Transaction Date: ${caseData.date}
    - Reason Code: ${caseData.reasonCode}
    - Payment Processor: ${caseData.processor}

    Tone: Professional, factual, firm, and compliant with Visa/Mastercard dispute resolution guidelines.
    
    Structure:
    1. Header: Merchant details, Case Reference.
    2. Executive Summary: Clearly state why the chargeback is invalid.
    3. Transaction Evidence: Describe the purchase and authorization.
    4. Delivery/Service Evidence: State that the goods were delivered/service provided.
    5. Rebuttal to Specific Reason Code: Address the specific claim of ${caseData.reasonCode}.
    6. Conclusion: Request the chargeback be reversed.
    
    Output strictly the body of the letter in Markdown format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        systemInstruction: "You are a specialized legal assistant for e-commerce dispute resolution.",
        temperature: 0.3, // Low temperature for more factual/consistent output
      }
    });

    return response.text || "Error: Could not generate defense. Please try again.";
  } catch (error) {
    console.error("Gemini generation error:", error);
    throw new Error("Failed to generate defense. Please check your API configuration.");
  }
};
