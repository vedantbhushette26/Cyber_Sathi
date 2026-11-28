'use client';

import { ArrowLeft, BadgeCheck, CheckCheck, Mic, MoreVertical, Paperclip, Phone, Smile, Video } from 'lucide-react';
import { HighlightText, SimulatorProps } from './SimulatorHighlight';

export default function WhatsAppSimulator({
  scenario,
  flaggedElements,
  submitted,
  onToggleFlag,
}: SimulatorProps) {
  const { content, suspiciousElements, isPhishing } = scenario;
  const senderName = content.senderName || 'Unknown Contact';
  const senderPhone = content.senderPhone || '';
  const initials = senderName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('') || 'W';

  const messages =
    content.messages && content.messages.length > 0
      ? content.messages
      : [
          {
            sender: 'them' as const,
            text: content.message || '',
            time: content.date || '10:42 AM',
          },
        ];

  return (
    <div className="border border-ink bg-[#efeae2] w-full max-w-sm mx-auto shadow-none font-sans overflow-hidden">
      {/* Phone Status Bar */}
      <div className="bg-[#054c44] text-white/90 px-4 py-1.5 flex items-center justify-between text-[10px] font-mono">
        <span>9:41</span>
        <span className="uppercase tracking-wider text-[9px] opacity-80">WhatsApp</span>
        <div className="flex items-center gap-1.5">
          <span>5G</span>
          <span>87%</span>
        </div>
      </div>

      {/* WhatsApp Chat Header */}
      <div className="bg-[#075e54] text-white px-3 py-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <ArrowLeft className="w-4 h-4 shrink-0 opacity-90" />
          <div className="w-9 h-9 rounded-full bg-[#128c7e] border border-white/25 flex items-center justify-center text-xs font-bold shrink-0">
            {initials}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <HighlightText
                text={senderName}
                elementsList={suspiciousElements}
                flaggedElements={flaggedElements}
                submitted={submitted}
                isPhishing={isPhishing}
                onToggleFlag={onToggleFlag}
                textClass="text-sm font-semibold text-white truncate"
              />
              {content.verifiedBadge && (
                <BadgeCheck className="w-4 h-4 text-[#25d366] shrink-0 fill-[#25d366] stroke-[#075e54]" />
              )}
            </div>
            {senderPhone ? (
              <HighlightText
                text={senderPhone}
                elementsList={suspiciousElements}
                flaggedElements={flaggedElements}
                submitted={submitted}
                isPhishing={isPhishing}
                onToggleFlag={onToggleFlag}
                textClass="text-[11px] text-white/80 font-mono block truncate"
              />
            ) : (
              <span className="text-[11px] text-white/80 block truncate">
                {content.contactStatus || 'online'}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0 opacity-90">
          <Video className="w-4 h-4" />
          <Phone className="w-4 h-4" />
          <MoreVertical className="w-4 h-4" />
        </div>
      </div>

      {/* Chat Thread */}
      <div className="p-3 space-y-2.5 min-h-[340px] max-h-[430px] overflow-y-auto bg-[#efeae2]">
        <div className="flex justify-center">
          <span className="bg-white/90 text-[#54656f] text-[10px] font-medium px-2.5 py-0.5 rounded shadow-xs uppercase tracking-wide">
            {content.date || 'Today'}
          </span>
        </div>

        <div className="bg-[#ffeecd] text-[#54656f] text-[10px] text-center px-3 py-1.5 rounded leading-snug mx-2">
          🔒 Messages and calls are end-to-end encrypted. No one outside of this chat can read or listen to them.
        </div>

        {messages.map((msg, idx) => {
          const isOutgoing = msg.sender === 'me';
          return (
            <div
              key={idx}
              className={`flex ${isOutgoing ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] px-3 py-2 rounded-lg text-[13px] leading-relaxed shadow-xs ${
                  isOutgoing
                    ? 'bg-[#d9fdd3] text-[#111b21] rounded-tr-none'
                    : 'bg-white text-[#111b21] rounded-tl-none border border-black/5'
                }`}
              >
                <div className="whitespace-pre-line break-words">
                  <HighlightText
                    text={msg.text}
                    elementsList={suspiciousElements}
                    flaggedElements={flaggedElements}
                    submitted={submitted}
                    isPhishing={isPhishing}
                    onToggleFlag={onToggleFlag}
                    textClass="font-sans text-[13px] text-[#111b21]"
                  />
                </div>
                <div className="flex items-center justify-end gap-1 mt-1">
                  <span className="text-[10px] text-[#667781]">{msg.time}</span>
                  {isOutgoing && <CheckCheck className="w-3.5 h-3.5 text-[#53bdeb]" />}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* WhatsApp Input Bar (visual only) */}
      <div className="bg-[#f0f2f5] border-t border-black/10 px-2.5 py-2 flex items-center gap-2">
        <div className="flex-1 bg-white rounded-full px-3 py-1.5 flex items-center gap-2 border border-black/10">
          <Smile className="w-4 h-4 text-[#54656f]" />
          <span className="text-xs text-[#667781] flex-1">Message</span>
          <Paperclip className="w-4 h-4 text-[#54656f]" />
        </div>
        <div className="w-8 h-8 rounded-full bg-[#00a884] text-white flex items-center justify-center shrink-0">
          <Mic className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}
