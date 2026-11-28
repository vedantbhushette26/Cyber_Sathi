'use client';

import { useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, CheckCircle2, Info, QrCode, ShieldAlert, ShieldCheck, XCircle } from 'lucide-react';
import { HighlightText, SimulatorProps } from './SimulatorHighlight';

export default function UPISimulator({
  scenario,
  flaggedElements,
  submitted,
  onToggleFlag,
}: SimulatorProps) {
  const { content, suspiciousElements, isPhishing } = scenario;
  const [simAction, setSimAction] = useState<'none' | 'pay_pin' | 'declined'>('none');

  const isPhonePe = content.upiApp === 'PhonePe';
  const mode = content.upiMode || 'COLLECT_REQUEST';
  const senderName = content.upiSenderName || content.senderName || 'UPI Merchant';
  const upiId = content.upiId || 'merchant@okaxis';
  const amount = content.upiAmount || '₹1,000';
  const note = content.upiNote || '';
  const actionLabel =
    content.upiActionLabel ||
    (mode === 'COLLECT_REQUEST' ? 'Accept & Pay' : 'Proceed to Pay');

  const headerBg = isPhonePe ? 'bg-[#5f259f]' : 'bg-[#1a73e8]';
  const accentText = isPhonePe ? 'text-[#5f259f]' : 'text-[#1a73e8]';
  const primaryBtn = isPhonePe
    ? 'bg-[#5f259f] hover:bg-[#4c1d80] text-white'
    : 'bg-[#1a73e8] hover:bg-[#1558b0] text-white';

  const initials = senderName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('') || 'U';

  return (
    <div className="border border-ink bg-[#f8f9fa] w-full max-w-sm mx-auto shadow-none font-sans overflow-hidden">
      {/* Phone Status Bar */}
      <div className={`${headerBg} text-white/90 px-4 py-1.5 flex items-center justify-between text-[10px] font-mono border-b border-white/15`}>
        <span>9:41</span>
        <span className="uppercase tracking-wider font-bold">
          {isPhonePe ? 'PhonePe' : 'Google Pay'} • UPI
        </span>
        <span>92%</span>
      </div>

      {/* App Header */}
      <div className={`${headerBg} text-white px-4 py-3 flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">
            {mode === 'QR_SCAN' ? <QrCode className="w-4 h-4" /> : initials}
          </div>
          <div>
            <p className="text-xs font-bold leading-tight">
              {mode === 'COLLECT_REQUEST'
                ? 'UPI Collect Request'
                : mode === 'QR_SCAN'
                ? 'Scan & Pay Merchant'
                : 'UPI Payment Request'}
            </p>
            <p className="text-[10px] text-white/80">NPCI Unified Payments Interface</p>
          </div>
        </div>
        <span className="text-[9px] font-mono uppercase bg-white/15 px-2 py-0.5 rounded">
          {mode === 'COLLECT_REQUEST' ? 'COLLECT' : mode === 'QR_SCAN' ? 'QR PAY' : 'PAY'}
        </span>
      </div>

      {/* Main Payment Card */}
      <div className="p-4 space-y-4">
        <div className="bg-white border border-zinc-200 rounded-xl p-4 space-y-4">
          {/* Sender Info */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center font-bold text-sm text-zinc-800 shrink-0">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-[10px] uppercase tracking-wider text-zinc-500 block">
                {mode === 'COLLECT_REQUEST' ? 'Requesting Money From You' : 'Paying To'}
              </span>
              <HighlightText
                text={senderName}
                elementsList={suspiciousElements}
                flaggedElements={flaggedElements}
                submitted={submitted}
                isPhishing={isPhishing}
                onToggleFlag={onToggleFlag}
                textClass="text-sm font-bold text-zinc-900 block truncate"
              />
              <HighlightText
                text={upiId}
                elementsList={suspiciousElements}
                flaggedElements={flaggedElements}
                submitted={submitted}
                isPhishing={isPhishing}
                onToggleFlag={onToggleFlag}
                textClass="text-xs font-mono text-zinc-600 block truncate"
              />
            </div>
          </div>

          {/* Amount Display */}
          <div className="bg-zinc-50 border border-zinc-200 rounded-lg py-3 px-4 text-center">
            <span className="text-[10px] uppercase tracking-widest text-zinc-500 block mb-1">
              Amount
            </span>
            <HighlightText
              text={amount}
              elementsList={suspiciousElements}
              flaggedElements={flaggedElements}
              submitted={submitted}
              isPhishing={isPhishing}
              onToggleFlag={onToggleFlag}
              textClass="text-3xl font-bold text-zinc-900 font-sans"
            />
          </div>

          {/* Note / Message */}
          {note && (
            <div className="border border-zinc-200 rounded-lg px-3 py-2.5 bg-zinc-50">
              <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-semibold block mb-0.5">
                Transaction Note
              </span>
              <HighlightText
                text={note}
                elementsList={suspiciousElements}
                flaggedElements={flaggedElements}
                submitted={submitted}
                isPhishing={isPhishing}
                onToggleFlag={onToggleFlag}
                textClass="text-xs text-zinc-800 leading-relaxed"
              />
            </div>
          )}

          {/* Optional extra banner/link inside UPI request */}
          {content.upiWarningBanner && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 flex items-start gap-2">
              <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <HighlightText
                text={content.upiWarningBanner}
                elementsList={suspiciousElements}
                flaggedElements={flaggedElements}
                submitted={submitted}
                isPhishing={isPhishing}
                onToggleFlag={onToggleFlag}
                textClass="text-[11px] text-amber-900 leading-snug"
              />
            </div>
          )}

          {/* Collect vs Send clarity strip */}
          <div className="flex items-center justify-between text-[11px] border-t border-zinc-100 pt-3 text-zinc-600">
            <span className="flex items-center gap-1.5 font-medium">
              {mode === 'COLLECT_REQUEST' ? (
                <>
                  <ArrowUpRight className="w-3.5 h-3.5 text-red-600" />
                  <span>Direction: <strong className="text-zinc-900">Money leaves your bank</strong></span>
                </>
              ) : (
                <>
                  <ArrowDownLeft className="w-3.5 h-3.5 text-zinc-700" />
                  <span>Bank A/c: <strong className="text-zinc-900">•••• 4821</strong></span>
                </>
              )}
            </span>
            <span className={`font-semibold ${accentText}`}>UPI PIN</span>
          </div>

          {/* Pay / Decline Action Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => setSimAction('declined')}
              className="py-2.5 px-3 rounded-lg border border-zinc-300 bg-white text-zinc-800 text-xs font-bold hover:bg-zinc-100 transition-colors cursor-pointer"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() => setSimAction('pay_pin')}
              className={`py-2.5 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${primaryBtn}`}
            >
              <HighlightText
                text={actionLabel}
                elementsList={suspiciousElements}
                flaggedElements={flaggedElements}
                submitted={submitted}
                isPhishing={isPhishing}
                onToggleFlag={onToggleFlag}
                textClass="text-xs font-bold text-white"
              />
            </button>
          </div>
        </div>

        {/* Interactive Classroom Simulation Feedback (when teacher clicks Pay or Decline) */}
        {simAction === 'pay_pin' && (
          <div className="bg-zinc-900 text-white rounded-xl p-3.5 text-xs space-y-2 border border-ink">
            <div className="flex items-center gap-2 font-bold text-amber-300">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>Simulated UPI PIN Prompt</span>
            </div>
            <p className="text-[11px] text-zinc-200 leading-relaxed">
              Entering your UPI PIN here will <strong>DEBIT {amount}</strong> from your account to <strong>{upiId}</strong>. You <strong>NEVER</strong> enter a UPI PIN to receive a refund, cashback, or prize.
            </p>
            <div className="flex justify-center gap-2 py-1">
              {[0, 1, 2, 3, 4, 5].map((dot) => (
                <span key={dot} className="w-3 h-3 rounded-full border border-white/60 inline-block" />
              ))}
            </div>
          </div>
        )}

        {simAction === 'declined' && (
          <div className="bg-zinc-100 border border-zinc-300 rounded-xl p-3 text-xs text-zinc-800 flex items-center gap-2">
            <XCircle className="w-4 h-4 text-zinc-600 shrink-0" />
            <span>Payment request declined in preview. Now submit your classification on the right.</span>
          </div>
        )}

        {/* Footer trust strip */}
        <div className="flex items-center justify-center gap-1.5 text-[10px] text-zinc-500">
          {submitted && !isPhishing ? (
            <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
          ) : (
            <ShieldCheck className="w-3.5 h-3.5 text-zinc-400" />
          )}
          <span>Secured by NPCI • Never share UPI PIN to receive money</span>
        </div>
      </div>
    </div>
  );
}
