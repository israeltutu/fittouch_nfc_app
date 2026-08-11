// api/chat.js - Vercel Serverless Function (FitTouch AI Assistant Engine)
// Esta função roda no servidor para processar a IA protegendo sua API Key.

export default async function handler(req, res) {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // Se o usuário abrir a URL no navegador (método GET), retorna status amigável
  if (req.method === 'GET') {
    return res.status(200).json({
      status: "online",
      service: "FitTouch AI Engine",
      message: "O servidor de IA do FitTouch NFC está ativo e operacional!",
      usage: "Envie uma requisição POST com JSON no formato: { message: 'sua duvida', gymName: 'Corpus Quality', equipmentName: 'Leg Press 45º' }"
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido. Use POST.' });
  }

  try {
    const { message, gymName, equipmentName, category, setting } = req.body || {};

    if (!message) {
      return res.status(400).json({ error: 'Mensagem não informada.' });
    }

    // 1. CHAVE DA API DA IA (Configurada nas variáveis do Vercel)
    const apiKey = process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY;

    // Se a chave ainda não estiver configurada no Vercel, retorna resposta inteligente de demonstração
    if (!apiKey) {
      const fallbackReply = generateFallbackResponse(message, equipmentName || 'Leg Press 45º');
      return res.status(200).json({ reply: fallbackReply, isMock: true });
    }

    // 2. ENGENHARIA DE PROMPT MESTRE (GUARDRAILS & SEGURANÇA BIOMECÂNICA)
    const systemPrompt = `Você é a Inteligência Artificial Oficial da ${gymName || 'Academia Corpus Quality'}, especialista no equipamento ${equipmentName || 'Aparelho de Musculação'}.

REGRAS RÍGIDAS DE ATENDIMENTO:
1. Responda de forma direta, encorajadora e curta (no máximo 3 frases).
2. Forneça instruções seguras de execução biomecânica baseadas nas regras da academia.
3. AJUSTE RECOMENDADO DA MÁQUINA: ${setting || 'Mantenha a postura firme no encosto'}.
4. SEGURANÇA MÉDICA: Se o aluno mencionar dor intensa, lesão prévia ou gravidez, alerte IMEDIATAMENTE para ele interromper o exercício e orientar para o professor do salão da academia.
5. NUNCA invente conselhos médicos nem prescreva remédios.`;

    // 3. CHAMADA À API DA IA (Google Gemini REST API)
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          { role: 'user', parts: [{ text: `${systemPrompt}\n\nPergunta do aluno: ${message}` }] }
        ],
        generationConfig: { maxOutputTokens: 150, temperature: 0.3 }
      })
    });

    const data = await response.json();
    const replyText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Mantenha a postura firme e execute o movimento de forma controlada!";

    return res.status(200).json({ reply: replyText, isMock: false });

  } catch (err) {
    console.error('Erro na API de IA:', err);
    return res.status(500).json({ error: 'Erro interno ao processar resposta da IA.' });
  }
}

// Resposta Inteligente Fallback para Testes Sem API Key
function generateFallbackResponse(msg, eq) {
  const text = msg.toLowerCase();
  if (text.includes('dor') || text.includes('joelho') || text.includes('ombro')) {
    return `Para o ${eq}: Se sentir dor articular ou desconforto, reduza a carga e interrompa o movimento se a dor persistir. ⚠️ Acionando o instrutor do salão para te avaliar!`;
  }
  if (text.includes('posição') || text.includes('pé') || text.includes('mão')) {
    return `No ${eq}, mantenha os pés/mãos alinhados na largura dos ombros para garantir estabilidade biomecânica ideal.`;
  }
  return `Excelente foco no ${eq}! Lembre-se de manter a postura colada no banco e expirar na fase de força do exercício.`;
}
