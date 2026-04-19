import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { supplements, goals } = req.body || {};

  if (!supplements || typeof supplements !== 'string') {
    return res.status(400).json({ error: 'Missing supplements' });
  }

  if (supplements.length > 2000) {
    return res.status(400).json({ error: 'Input too long' });
  }

  const prompt = `You are a supplement science expert. Analyze this supplement stack and return ONLY valid JSON — no markdown, no code fences, no text outside the JSON object.

Supplements: ${supplements}
Health goals: ${goals || 'general health'}

Return this exact structure:
{
  "score": <integer 0-100 representing overall stack quality given the goals>,
  "scoreLabel": "<short phrase like 'Well-optimized' or 'Needs attention' or 'Solid foundation'>",
  "supplements": [<array of clean supplement names parsed from input, with dosages if provided>],
  "findings": [
    {
      "type": "danger" | "warn" | "ok" | "info",
      "title": "<short finding title>",
      "desc": "<1-2 sentence explanation, specific to the user's stack>"
    }
  ],
  "proFindings": [
    {
      "type": "info",
      "title": "<advanced insight title>",
      "desc": "<teaser sentence that hints at the insight without revealing the full answer>"
    }
  ],
  "summary": "<2-3 sentence overall assessment>"
}

Rules:
- findings: exactly 3-4 items covering the most important interactions, redundancies, obvious wins, or clear gaps for their goals
- proFindings: exactly 2-3 advanced items (timing optimizations, synergy pairings, specific gap analysis). Tease them — don't reveal the full insight in desc.
- Be specific to the actual supplements listed, not generic advice
- Use "danger" for real interaction risks, "warn" for suboptimal choices, "ok" for good choices, "info" for neutral observations
- Score should reflect how well the stack matches their stated goals, penalizing interactions/redundancies and rewarding good goal-fit`;

  try {
    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1200,
      messages: [{ role: 'user', content: prompt }]
    });

    const text = message.content[0].text.replace(/```json|```/g, '').trim();
    const result = JSON.parse(text);

    return res.status(200).json(result);
  } catch (e) {
    console.error('Analysis error:', e);
    return res.status(500).json({ error: 'Analysis failed' });
  }
}
