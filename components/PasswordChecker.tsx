'use client';

import { useState, useMemo } from 'react';
import { Check, Eye, EyeOff, Lock, ShieldAlert, ShieldCheck, Sparkles, X } from 'lucide-react';
import { COMMON_PASSWORDS, DICTIONARY_WORDS } from '@/lib/commonPasswords';

const KEYBOARD_ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];

function hasSequentialCharacters(pw: string): boolean {
  const lower = pw.toLowerCase();
  if (lower.length < 3) return false;

  for (let i = 0; i <= lower.length - 3; i++) {
    const c1 = lower.charCodeAt(i);
    const c2 = lower.charCodeAt(i + 1);
    const c3 = lower.charCodeAt(i + 2);
    const isAlnumRun = /[a-z0-9]{3}/.test(lower.slice(i, i + 3));
    if (isAlnumRun && ((c2 - c1 === 1 && c3 - c2 === 1) || (c1 - c2 === 1 && c2 - c3 === 1))) {
      return true;
    }

    const slice = lower.slice(i, i + 3);
    const revSlice = slice.split('').reverse().join('');
    if (KEYBOARD_ROWS.some((row) => row.includes(slice) || row.includes(revSlice))) {
      return true;
    }
  }
  return false;
}

function detectPatternHint(pw: string): string {
  if (!pw) return 'empty';
  if (/^\d+$/.test(pw)) return 'digits only';
  if (/^[a-zA-Z]+$/.test(pw)) return 'letters only';
  if (/^[a-zA-Z]+\d+$/.test(pw)) return 'word + trailing digits';
  if (/^[a-zA-Z]+[^A-Za-z0-9]\d+$/.test(pw)) return 'word + symbol + year/digits';
  if (pw.length >= 14 && (pw.match(/[^A-Za-z0-9]/g) || []).length >= 2) {
    return 'multi-word passphrase with symbols and digits';
  }
  return 'mixed characters (letters, digits, symbols)';
}

interface AIResult {
  whyRisky: string;
  alternatives: string[];
  tip: string;
}

export default function PasswordChecker() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showPayload, setShowPayload] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiResult, setAiResult] = useState<AIResult | null>(null);

  const analysis = useMemo(() => {
    const lengthOk = password.length >= 12;
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);
    const isCommonPassword = password.length > 0 && COMMON_PASSWORDS.has(password.toLowerCase());
    const lower = password.toLowerCase();
    const matchedDictWord =
      password.length >= 4
        ? DICTIONARY_WORDS.find((word) => lower.includes(word)) || null
        : null;
    const hasDictionaryWord = matchedDictWord !== null;
    const hasRepeatedChars = /(.)\1{2,}/.test(password);
    const hasSequentialChars = hasSequentialCharacters(password);

    const rules = [
      { id: 'length', label: 'At least 12 characters long', passed: lengthOk },
      { id: 'upper', label: 'Contains uppercase letter (A–Z)', passed: hasUpper },
      { id: 'lower', label: 'Contains lowercase letter (a–z)', passed: hasLower },
      { id: 'number', label: 'Contains number (0–9)', passed: hasNumber },
      { id: 'special', label: 'Contains special character (!@#$...)', passed: hasSpecial },
      { id: 'common', label: 'Not in top 500 common passwords', passed: password.length > 0 && !isCommonPassword },
      { id: 'dictionary', label: 'No common dictionary word detected', passed: password.length > 0 && !hasDictionaryWord },
      { id: 'repeated', label: 'No 3+ repeated characters (e.g. aaa, 111)', passed: password.length > 0 && !hasRepeatedChars },
      { id: 'sequential', label: 'No sequential runs (e.g. abc, 123, qwe)', passed: password.length > 0 && !hasSequentialChars },
    ];

    const passedCount = rules.filter((r) => r.passed).length;
    let strength: 'Weak' | 'Moderate' | 'Strong' = 'Weak';
    if (password.length >= 8 && !isCommonPassword) {
      if (passedCount >= 8) strength = 'Strong';
      else if (passedCount >= 5) strength = 'Moderate';
    }

    const scorePercent = password.length === 0 ? 0 : Math.round((passedCount / rules.length) * 100);
    const failedRules = rules.filter((r) => !r.passed).map((r) => r.label);

    const metrics = {
      length: password.length,
      strength,
      hasUpper,
      hasLower,
      hasNumber,
      hasSpecial,
      isCommonPassword,
      hasDictionaryWord,
      hasRepeatedChars,
      hasSequentialChars,
      failedRules,
      patternHint: detectPatternHint(password),
      seedReference: password,
    };

    return { rules, strength, scorePercent, metrics, matchedDictWord };
  }, [password]);

  const handlePasswordChange = (val: string) => {
    setPassword(val);
    setAiResult(null);
    setAiError('');
  };

  const handleAnalyzeWithAI = async () => {
    if (!password) return;
    setAiLoading(true);
    setAiError('');
    setAiResult(null);

    try {
      const res = await fetch('/api/password-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ metrics: analysis.metrics }),
      });

      const data = await res.json();
      if (!res.ok) {
        setAiError(data.error || 'Failed to generate AI analysis.');
      } else {
        setAiResult(data);
      }
    } catch {
      setAiError('Could not connect to AI service. Please try again.');
    } finally {
      setAiLoading(false);
    }
  };

  const strengthColor =
    analysis.strength === 'Strong'
      ? 'bg-green-600'
      : analysis.strength === 'Moderate'
      ? 'bg-amber-500'
      : 'bg-red-600';

  const strengthTextColor =
    analysis.strength === 'Strong'
      ? 'text-green-700'
      : analysis.strength === 'Moderate'
      ? 'text-amber-700'
      : 'text-red-700';

  return (
    <div className="flex-1 bg-canvas py-12 px-6">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Editorial Header */}
        <div className="border-b-2 border-ink pb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-link font-sans block mb-1">
              Password Hygiene // Client-Side Analysis
            </span>
            <h1 className="font-display text-4xl font-light uppercase tracking-tight text-ink">
              Password Strength Checker
            </h1>
          </div>
          <div className="flex items-center gap-2 border border-hairline bg-canvas-soft px-3 py-2 text-[11px] font-mono text-body">
            <Lock className="w-3.5 h-3.5 text-link" />
            <span>Zero-Knowledge: Password Never Leaves Browser</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Input, Strength Bar, Rules Checklist */}
          <div className="lg:col-span-7 space-y-6">
            <div className="border border-ink p-6 bg-canvas space-y-4">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password-input"
                  className="text-xs font-bold uppercase tracking-wider text-ink"
                >
                  Enter Sample Password to Test
                </label>
                <span className="text-[11px] font-mono text-body">
                  Length: {password.length} chars
                </span>
              </div>

              <div className="relative flex items-center">
                <input
                  id="password-input"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => handlePasswordChange(e.target.value)}
                  placeholder="Type a password or click a classroom demo below..."
                  autoComplete="off"
                  className="w-full bg-canvas text-ink border border-ink px-4 py-3 pr-12 text-sm font-mono rounded-none outline-none focus:border-link"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 text-body hover:text-ink cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Classroom Quick Presets */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-[10px] uppercase font-bold tracking-wider text-body">
                  Demo Presets:
                </span>
                {[
                  { label: 'Weak ("password123")', value: 'password123' },
                  { label: 'Moderate ("Rahul@2004")', value: 'Rahul@2004' },
                  { label: 'Strong ("Kite!River#92Maple")', value: 'Kite!River#92Maple' },
                ].map((preset) => (
                  <button
                    key={preset.value}
                    type="button"
                    onClick={() => handlePasswordChange(preset.value)}
                    className="text-[11px] border border-hairline px-2.5 py-1 hover:border-ink bg-canvas-soft text-ink cursor-pointer rounded-none"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              {/* Strength Bar */}
              <div className="pt-2 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                  <span className="text-body">Strength Rating</span>
                  <span className={password ? strengthTextColor : 'text-body'}>
                    {password ? `${analysis.strength} (${analysis.scorePercent}%)` : 'Awaiting Input'}
                  </span>
                </div>
                <div className="w-full h-2.5 bg-canvas-soft border border-hairline overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      password ? strengthColor : 'bg-transparent'
                    }`}
                    style={{ width: `${analysis.scorePercent}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Pass/Fail Rules Checklist */}
            <div className="border border-hairline p-6 bg-canvas-soft space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-ink border-b border-hairline pb-2">
                Security Rule Checklist
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {analysis.rules.map((rule) => {
                  const active = password.length > 0;
                  return (
                    <div
                      key={rule.id}
                      className={`flex items-start gap-2.5 p-2.5 border text-xs bg-canvas ${
                        !active
                          ? 'border-hairline text-body'
                          : rule.passed
                          ? 'border-green-300 text-ink'
                          : 'border-red-300 text-red-800'
                      }`}
                    >
                      <span className="mt-0.5 shrink-0">
                        {!active ? (
                          <span className="w-3.5 h-3.5 border border-hairline inline-block" />
                        ) : rule.passed ? (
                          <Check className="w-4 h-4 text-green-600" />
                        ) : (
                          <X className="w-4 h-4 text-red-600" />
                        )}
                      </span>
                      <span className="leading-snug">{rule.label}</span>
                    </div>
                  );
                })}
              </div>
              {password.length > 0 && analysis.matchedDictWord && (
                <p className="text-[11px] font-mono text-red-700 pt-1">
                  Dictionary match flagged locally: &ldquo;{analysis.matchedDictWord}&rdquo;
                </p>
              )}
            </div>
          </div>

          {/* Right Column: AI Mentor Feedback (Metrics Only) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-ink p-6 bg-canvas space-y-4">
              <div className="border-b border-hairline pb-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-link block mb-1">
                  Groq AI Security Coach
                </span>
                <h2 className="font-display text-xl text-ink">
                  Pattern Risk & Safer Alternatives
                </h2>
                <p className="text-xs text-body mt-1 leading-relaxed">
                  Only the anonymized boolean &amp; length metrics below are sent to the API—never your password text.
                </p>
              </div>

              <button
                type="button"
                onClick={handleAnalyzeWithAI}
                disabled={!password || aiLoading}
                className="w-full bg-ink text-canvas hover:bg-canvas hover:text-ink border border-ink py-3.5 px-4 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2 rounded-none"
              >
                <Sparkles className="w-4 h-4" />
                {aiLoading ? 'Analyzing Metrics...' : 'Explain Risk & Suggest Alternatives'}
              </button>

              <button
                type="button"
                onClick={() => setShowPayload(!showPayload)}
                className="text-[11px] font-mono text-link hover:underline cursor-pointer"
              >
                {showPayload ? 'Hide' : 'Inspect'} JSON metrics sent to API
              </button>

              {showPayload && (
                <pre className="bg-canvas-soft border border-hairline p-3 text-[10px] font-mono text-ink overflow-x-auto">
                  {JSON.stringify({ metrics: analysis.metrics }, null, 2)}
                </pre>
              )}

              {aiError && (
                <div className="border border-red-300 bg-red-50 text-red-800 p-3 text-xs">
                  {aiError}
                </div>
              )}

              {aiResult && (
                <div className="space-y-4 pt-2 border-t border-hairline">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink mb-1">
                      {analysis.strength === 'Strong' ? (
                        <ShieldCheck className="w-4 h-4 text-green-600" />
                      ) : (
                        <ShieldAlert className="w-4 h-4 text-red-600" />
                      )}
                      <span>Risk Assessment</span>
                    </div>
                    <p className="text-xs text-ink-soft font-serif leading-relaxed">
                      {aiResult.whyRisky}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-ink mb-2">
                      3 Stronger Alternatives (Derived from Your Input)
                    </h3>
                    <ul className="space-y-1.5">
                      {aiResult.alternatives.map((alt, idx) => (
                        <li
                          key={idx}
                          className="bg-canvas-soft border border-hairline px-3 py-2 text-xs font-mono text-ink"
                        >
                          {alt}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-canvas-soft border-l-2 border-link p-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-link block mb-0.5">
                      Memorable Classroom Tip
                    </span>
                    <p className="text-xs text-ink leading-relaxed">{aiResult.tip}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
