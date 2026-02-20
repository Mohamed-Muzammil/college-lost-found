'use server';

import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY || process.env.GEMINI_API_KEY!;
const genAI = new GoogleGenerativeAI(apiKey);

export async function analyzeImage(formData: FormData) {
    try {
        const file = formData.get('file') as File;
        if (!file) {
            throw new Error('No file uploaded');
        }

        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const base64Image = buffer.toString('base64');

        // ✅ FIXED: Updated to the model version found in your terminal
        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

        const prompt = `Analyze this image of a lost item. 
    1. Generate a concise title (max 5 words).
    2. Generate a short description (1 sentence).
    
    Return the result in valid JSON format:
    {
      "title": "string",
      "description": "string"
    }`;

        const result = await model.generateContent([
            prompt,
            {
                inlineData: {
                    data: base64Image,
                    mimeType: file.type,
                },
            },
        ]);

        const responseText = result.response.text();
        const cleanText = responseText.replace(/```json\n?|\n?```/g, '').trim();

        return JSON.parse(cleanText);
    } catch (error) {
        console.error('Gemini Analysis Error:', error);
        throw new Error('Failed to analyze image');
    }
}