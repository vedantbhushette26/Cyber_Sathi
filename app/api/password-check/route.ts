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
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if ('password' in body) {
      return NextResponse.json(
        { error: 'Raw passwords must never be sent to the server. Send metrics only.' },
        { status: 400 }
      );
    }

    const metrics: PasswordMetrics | undefined = body?.metrics;
    if (!metrics || typeof metrics.length !== 'number') {
      return NextResponse.json({ error: 'Invalid metrics payload' }, { status: 400 });
    }

    const groqApiKey = process.env.GROQ_API_KEY;
    if (!groqApiKey) {
      return NextResponse.json({ error: 'Groq API key not configured' }, { status: 500 });
    }

    const groqModel = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';

    const systemPrompt = `You are a cybersecurity educator explaining password safety to students in a classroom.
You ONLY receive anonymized password metrics—never the actual password.
Respond ONLY with valid JSON matching this exact schema:
{
  "whyRisky": "2-3 concise sentences explaining the security risk (or strength) based on the metrics.",
  "alternatives": ["Example1", "Example2", "Example3"],
  "tip": "One short, memorable rule-of-thumb tip."
}
Rules:
- Each item in "alternatives" must be a realistic, strong 14+ char illustrative password/passphrase following a similar structural pattern (${metrics.patternHint}) WITHOUT using common words alone or sequential/repeated characters.
- Do not include markdown fences or extra text outside the JSON.`;

    const userPrompt = `Analyze these password metrics:
- Length: ${metrics.length}
- Strength Rating: ${metrics.strength}
- Has Uppercase: ${metrics.hasUpper}
- Has Lowercase: ${metrics.hasLower}
- Has Number: ${metrics.hasNumber}
- Has Special Character: ${metrics.hasSpecial}
- Matches Top-500 Common Password: ${metrics.isCommonPassword}
- Contains Dictionary Word: ${metrics.hasDictionaryWord}
- Has Repeated Characters (e.g. aaa, 111): ${metrics.hasRepeatedChars}
- Has Sequential Characters (e.g. abc, 123, qwerty): ${metrics.hasSequentialChars}
- Failed Rules: ${metrics.failedRules.length > 0 ? metrics.failedRules.join(', ') : 'None'}
- Structural Pattern: ${metrics.patternHint}`;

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
      return NextResponse.json({
        whyRisky: rawContent || 'Unable to parse structured AI feedback.',
        alternatives: [
          'Kite!River#92Maple',
          'Mango$Cloud74Train',
          'Chai@Orbit58Breeze',
        ],
        tip: 'Combine 3–4 unrelated words with symbols and non-sequential numbers to reach 14+ characters.',
      });
    }
  } catch (error) {
    console.error('Password check API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
