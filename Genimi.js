export default async function handler(req, res) {
  // 1. Validar que la petición desde Roblox sea un método POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido. Usa POST.' });
  }

  // 2. Obtener la API Key de Gemini desde la URL
  const { key } = req.query;
  
  if (!key) {
    return res.status(400).json({ error: 'Falta la API Key en los parámetros.' });
  }

  try {
    // 3. Apuntar al endpoint oficial de Google Gemini 1.5 Flash
    const targetUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${key}`;

    // 4. Hacer el reenvío del payload JSON de Roblox hacia Google
    const response = await fetch(targetUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(req.body),
    });

    // 5. Capturar la respuesta de Google y enviársela de vuelta al juego
    const data = await response.json();
    return res.status(response.status).json(data);

  } catch (error) {
    console.error('Error en el puente de Vercel:', error);
    return res.status(500).json({ error: 'Error interno de red en el servidor proxy.' });
  }
}
