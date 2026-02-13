import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Helper to validate API key
export const checkApiKey = (): boolean => {
  return !!apiKey;
};

export const generateInterviewQuestions = async (targetRole: string): Promise<string[]> => {
  if (!apiKey) throw new Error("API Key not found");

  const model = "gemini-3-flash-preview";
  const prompt = `
    I am a fresher/new graduate applying for a position as a ${targetRole}.
    Act as a Senior Career Consultant. I need you to generate 5-7 targeted, specific questions 
    that will help you gather the necessary information to build a high-impact, ATS-optimized resume for me.
    
    Focus on:
    1. Academic projects relevant to ${targetRole}.
    2. Technical skills and tools.
    3. Soft skills and leadership experiences.
    4. Internships or volunteer work.
    5. Educational achievements.

    Return the output as a JSON array of strings. Do not include any other text.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING
          }
        }
      }
    });

    const text = response.text;
    if (!text) return ["Could not generate questions. Please try again."];
    
    return JSON.parse(text) as string[];
  } catch (error) {
    console.error("Error generating questions:", error);
    throw new Error("Failed to generate interview questions.");
  }
};

export const draftResume = async (targetRole: string, qaList: {question: string, answer: string}[]): Promise<string> => {
  if (!apiKey) throw new Error("API Key not found");

  const model = "gemini-3-flash-preview";
  
  const formattedQA = qaList.map((qa, index) => `Q${index+1}: ${qa.question}\nA${index+1}: ${qa.answer}`).join('\n\n');

  const prompt = `
    Act as an Expert Resume Writer specializing in entry-level recruitment.
    
    Target Role: ${targetRole}
    
    Candidate Information (derived from interview):
    ${formattedQA}
    
    Task:
    Draft a high-impact, one-page resume optimized for Applicant Tracking Systems (ATS).
    
    Requirements:
    1. Structure: Header (Name, Contact placeholders), Professional Summary, Education, Technical Skills (if applicable), Projects, Experience (Internships/Volunteering), Certifications/Awards.
    2. Use strong action verbs (e.g., 'Spearheaded', 'Developed', 'Analyzed').
    3. Focus on transferable skills and academic achievements since the candidate has limited professional experience.
    4. Format the output in clean, structured Markdown. 
    5. Do not use complex tables or images. Use standard bullet points.
    6. Ensure the tone is professional and confident.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "Failed to draft resume.";
  } catch (error) {
    console.error("Error drafting resume:", error);
    throw new Error("Failed to generate resume draft.");
  }
};

export const refineResume = async (currentResume: string, instruction: string): Promise<string> => {
   if (!apiKey) throw new Error("API Key not found");
   const model = "gemini-3-flash-preview";

   const prompt = `
    You are a Resume Editor. 
    Current Resume (Markdown):
    ${currentResume}

    User Instruction for Refinement:
    ${instruction}

    Please provide the updated resume in Markdown format. Keep the structure clean and professional.
   `;

   try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || currentResume;
  } catch (error) {
    console.error("Error refining resume:", error);
    throw new Error("Failed to refine resume.");
  }
}
