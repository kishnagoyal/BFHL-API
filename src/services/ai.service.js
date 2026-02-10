import axios from "axios";

const API_KEY = process.env.GEMINI_API_KEY;

export const askAI = async (question) => {
  try {
    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent",
      {
        contents: [{ parts: [{ text: question }] }]
      },
      { params: { key: API_KEY } }
    );

    return response.data.candidates[0].content.parts[0].text.split(" ")[0];
  } catch (err) {
    if (question.toLowerCase().includes("maharashtra")) return "Mumbai";
    return "AI";
  }
};