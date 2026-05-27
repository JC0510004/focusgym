import { GoogleGenerativeAI } from '@google/generative-ai';
import { createServer } from 'http';
import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

function loadEnv() {
  const envPath = resolve(__dirname, '..', 'frontend', '.env');
  try {
    const content = readFileSync(envPath, 'utf-8');
    for (const line of content.split('\n')) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx === -1) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      if ((val.startsWith("'") && val.endsWith("'")) || (val.startsWith('"') && val.endsWith('"'))) {
        val = val.slice(1, -1);
      }
      process.env[key] = val;
    }
  } catch (err) {
    console.warn('Warning: could not load frontend/.env', err.message);
  }
}

loadEnv();

const server = createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method !== 'POST' || req.url !== '/api/gemini') {
    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Not Found' }));
    return;
  }

  try {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', async () => {
      try {
        const { message, history, rutinas } = JSON.parse(body);

        if (!message) {
          res.writeHead(400);
          res.end(JSON.stringify({ error: 'Message is required' }));
          return;
        }

        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
          console.error('GEMINI_API_KEY not set');
          res.writeHead(500);
          res.end(JSON.stringify({ error: 'GEMINI_API_KEY no configurada' }));
          return;
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({
          model: 'gemini-2.5-flash-lite',
        });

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

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ response }));
      } catch (err) {
        console.error('Gemini API error:', err.message, err.stack);
        res.writeHead(500);
        res.end(JSON.stringify({ error: err.message || 'Error processing request' }));
      }
    });
  } catch (error) {
    console.error('Request error:', error);
    res.writeHead(500);
    res.end(JSON.stringify({ error: 'Error processing request' }));
  }
});

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`\n  🚀 API Server running at http://localhost:${PORT}`);
  console.log(`  📡 Proxied by Vite at http://localhost:3000/api\n`);
});
