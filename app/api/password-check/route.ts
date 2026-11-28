import { NextResponse } from 'next/server';

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

interface PasswordMetrics {
  length: number;
  strength: 'Weak' | 'Moderate' | 'Strong';
  hasUpper: boolean;
  hasLower: boolean;
  hasNumber: boolean;
  hasSpecial: boolean;
  isCommonPassword: boolean;
  hasDictionaryWord: boolean;
  hasRepeatedChars: boolean;
  hasSequentialChars: boolean;
  failedRules: string[];
  patternHint: string;
  seedReference?: string;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const metrics: PasswordMetrics | undefined = body?.metrics;
    if (!metrics || typeof metrics.length !== 'number') {
      return NextResponse.json({ error: 'Invalid metrics payload' }, { status: 400 });
    }

    const groqApiKey = process.env.GROQ_API_KEY;
    if (!groqApiKey) {
      return NextResponse.json({ error: 'Groq API key not configured' }, { status: 500 });
    }

    const groqModel = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';

    const baseSeed = metrics.seedReference?.trim() || '';

    const systemPrompt = `You are a cybersecurity educator demonstrating password strengthening in a classroom.
Respond ONLY with valid JSON matching this exact schema:
{
  "whyRisky": "2-3 concise sentences explaining the security risk (or strength) of the input password pattern.",
  "alternatives": ["Alternative1", "Alternative2", "Alternative3"],
  "tip": "One short, memorable rule-of-thumb tip."
}
Rules for "alternatives":
- You MUST take direct inspiration/reference from the user's input reference: "${baseSeed}".
- Create 3 distinct MODIFIED, MUCH STRONGER (14+ characters) versions derived from "${baseSeed}".
- Keep recognizable core elements of the user's original concept/words so the user can easily remember it, but transform it into a robust password by:
  1. Turning it into a multi-word passphrase using the original word as an anchor (e.g., if input is "Rahul@2004", suggest like "Rahul!Bikes#Across2026", "2004*Rahul*Climbs*Himalaya", "Rahul_Sings#BlueSky99").
  2. If the input is simple letters/numbers (e.g. "password123"), expand and modify it cleverly (e.g. "Pass!Word#Vault9842", "73#Beyond*PassWords!9", "MySafe#Password$Keep2026").
  3. Adding uppercase, lowercase, numbers, and symbols (!@#$%^&*), eliminating sequential runs (no 123, abc) and repeated characters.
- Each of the 3 alternatives must be 14+ characters long, strong, and distinct.
- Do not include markdown fences or any text outside the JSON.`;

    const userPrompt = `Analyze and strengthen this password:
- User Input Reference: "${baseSeed}"
- Length: ${metrics.length}
- Strength Rating: ${metrics.strength}
- Has Uppercase: ${metrics.hasUpper}
- Has Lowercase: ${metrics.hasLower}
- Has Number: ${metrics.hasNumber}
- Has Special Character: ${metrics.hasSpecial}
- Matches Top-500 Common Password: ${metrics.isCommonPassword}
- Contains Dictionary Word: ${metrics.hasDictionaryWord}
- Has Repeated Characters: ${metrics.hasRepeatedChars}
- Has Sequential Characters: ${metrics.hasSequentialChars}
- Failed Rules: ${metrics.failedRules.length > 0 ? metrics.failedRules.join(', ') : 'None'}
- Structural Pattern: ${metrics.patternHint}

Generate 3 modified, 14+ char strong versions derived directly from "${baseSeed}".`;

    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${groqApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: groqModel,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.6,
        max_tokens: 600,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('Groq API error (password-check):', errorData);
      return NextResponse.json({ error: 'AI service temporarily unavailable' }, { status: 503 });
    }

    const data = await response.json();
    const rawContent: string = data.choices?.[0]?.message?.content || '';

    const cleaned = rawContent
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/```$/i, '')
      .trim();

    try {
      const parsed = JSON.parse(cleaned);
      return NextResponse.json({
        whyRisky: String(parsed.whyRisky || ''),
        alternatives: Array.isArray(parsed.alternatives)
          ? parsed.alternatives.slice(0, 3).map(String)
          : [],
        tip: String(parsed.tip || ''),
      });
    } catch {
      const sanitized = baseSeed.replace(/[^a-zA-Z0-9]/g, '') || 'Key';
      return NextResponse.json({
        whyRisky: rawContent || 'Unable to parse structured AI feedback.',
        alternatives: [
          `${sanitized}!River#92Maple`,
          `2026$${sanitized}*Breeze#71`,
          `BlueSky#${sanitized}!Keep98`,
        ],
        tip: 'Transform your existing word into a memorable 14+ character passphrase by adding 2-3 extra words, symbols, and non-sequential numbers.',
      });
    }
  } catch (error) {
    console.error('Password check API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
