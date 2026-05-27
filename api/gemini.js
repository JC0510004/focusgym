import { GoogleGenerativeAI } from '@google/generative-ai';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { message, history, rutinas } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'Gemini API key not configured' });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash-lite' });

    const systemInstruction =
      'Eres un entrenador personal experto con 15 años de experiencia en fitness, nutrición y bienestar. ' +
      'Tu nombre es "AI Coach" de FocusGym. ' +
      'Responde en español de forma motivadora, profesional y personalizada. ' +
      'Ofrece consejos sobre ejercicios, rutinas, nutrición y recuperación. ' +
      'Mantén las respuestas concisas (máximo 150 palabras). ' +
      'Siempre termina con una pregunta para mantener la conversación.';

    let contextSuffix = '';
    if (rutinas?.length > 0) {
      contextSuffix =
        'Contexto: el usuario tiene estas rutinas registradas: ' +
        rutinas
          .map((r) => `${r.ejercicio} (${r.series}x${r.repeticiones}, objetivo: ${r.objetivo})`)
          .join(', ') +
        '.';
    }

    const historyParts = (history || []).map((msg) => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }],
    }));

    const chat = model.startChat({
      systemInstruction: { parts: [{ text: systemInstruction }] },
      history: historyParts,
    });

    const userMessage = contextSuffix ? `${message}\n\n${contextSuffix}` : message;
    const result = await chat.sendMessage(userMessage);
    const response = result.response.text();

    return res.status(200).json({ response });
  } catch (error) {
    console.error('Gemini API error:', error);
    return res.status(500).json({ error: 'Error processing request' });
  }
}
