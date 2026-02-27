
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { GeneratedContent } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    svgCode: {
      type: Type.STRING,
      description: "The full SVG code for the card. Must be standard SVG xml. Ensure it has width='100%' height='100%' and correct viewBox. Design it to look like a high-quality social media card. Use gradients, shapes, and styled typography.",
    },
    title: {
      type: Type.STRING,
      description: "A catchy, click-bait style title for Xiaohongshu.",
    },
    content: {
      type: Type.STRING,
      description: "The body text/caption for the post, including emojis.",
    },
    tags: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Relevant hashtags.",
    },
  },
  required: ["svgCode", "title", "content", "tags"],
};

export const generateCardContent = async (
    prompt: string, 
    style: string, 
    size: { width: number, height: number }, 
    imageBase64?: string
): Promise<GeneratedContent> => {
  try {
    let imagePromptAddon = "";
    if (imageBase64) {
      imagePromptAddon = `
      IMPORTANT: A user image is provided.
      1. You MUST include this user image in the SVG design.
      2. Use the placeholder string exactly: "___USER_IMAGE___" as the href attribute value for the <image> tag.
      3. Example: <image href="___USER_IMAGE___" x="0" y="0" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" mask="url(#yourMask)" />
      4. Design the card layout around this image (e.g., as a full background, a polaroid frame, or a central circle). Do not obscure the main subject of the image with text.
      `;
    }

    const systemPrompt = `
      You are a professional Xiaohongshu (RedNote) content creator and designer.
      
      Task: Create a social media card and copywriting based on the user request.
      Context/Prompt: "${prompt}"
      Visual Style: "${style}"
      Target Dimensions: ${size.width}x${size.height}
      ${imagePromptAddon}
      
      1. **Visual (SVG):** Generate a beautiful, modern SVG image.
         - ViewBox: "0 0 ${size.width} ${size.height}".
         - Width/Height attributes: set to "100%".
         - Fonts: Use generic font families like 'sans-serif', 'serif'. 
         - Text Wrapping: SVG does not auto-wrap. You MUST manually break lines using <tspan x="..." dy="..."> for longer text or titles.
         - Design: High contrast, readable text, trendy aesthetics (e.g., Memphis, Y2K, Minimalist, Gradient).
         - Colors: Use a palette that matches the "${style}" style.
         - NO placeholder images. Draw geometric shapes, patterns, or use the provided user image.
      
      2. **Copywriting:**
         - Title: Engaging, emotional, or curiousity-inducing. Max 20 chars.
         - Content: Conversational tone, use plenty of emojis, structured with line breaks.
         - Tags: 5-8 relevant tags.
    `;

    const parts: any[] = [{ text: systemPrompt }];
    
    // Add image if provided so the model can generate relevant text content
    if (imageBase64) {
        // Strip data url prefix if present
        const base64Data = imageBase64.split(',')[1] || imageBase64;
        parts.push({
            inlineData: {
                mimeType: 'image/jpeg', // Assuming jpeg/png, standard for uploads
                data: base64Data
            }
        });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: parts.length > 1 ? parts : systemPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        thinkingConfig: { thinkingBudget: 0 } 
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    return JSON.parse(text) as GeneratedContent;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      svgCode: `<svg viewBox="0 0 ${size.width} ${size.height}" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="${size.width}" height="${size.height}" fill="#f3f4f6"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="#333">Generation Failed</text></svg>`,
      title: "Error Generating Content",
      content: "Please check your API key or try again later.",
      tags: ["error", "retry"]
    };
  }
};
