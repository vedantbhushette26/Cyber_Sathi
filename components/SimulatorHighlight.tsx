'use client';

import React from 'react';

export type ScenarioTypeValue =
  | 'EMAIL'
  | 'WEBPAGE'
  | 'SMS'
  | 'FAKE_AD'
  | 'WHATSAPP'
  | 'UPI'
  | 'JOB_OFFER';

export interface SuspiciousElement {
  id: string;
  target: string;
  label: string;
  explanation: string;
}

export interface WhatsAppMessage {
  sender: 'them' | 'me';
  text: string;
  time: string;
}

export interface ScenarioContent {
  // Email / Webpage
  sender?: string;
  senderName?: string;
  recipient?: string;
  subject?: string;
  date?: string;
  body?: string;
  url?: string;
  pageTitle?: string;
  company?: string;
  bodyHtml?: string;
  // SMS
  senderPhone?: string;
  recipientPhone?: string;
  message?: string;
  // Fake Ad
  adHeadline?: string;
  adBody?: string;
  adCTA?: string;
  adSource?: string;
  adPrice?: string;
  // WhatsApp
  verifiedBadge?: boolean;
  contactStatus?: string;
  messages?: WhatsAppMessage[];
  // UPI
  upiApp?: 'GPay' | 'PhonePe';
  upiMode?: 'COLLECT_REQUEST' | 'SEND_MONEY' | 'QR_SCAN';
  upiSenderName?: string;
  upiId?: string;
  upiAmount?: string;
  upiNote?: string;
  upiActionLabel?: string;
  upiWarningBanner?: string;
  // Job Offer
  jobPlatform?: 'LinkedIn' | 'Naukri';
  jobTitle?: string;
  jobCompany?: string;
  jobLocation?: string;
  jobSalary?: string;
  jobPosted?: string;
  jobRequirements?: string[];
  jobDescription?: string;
  jobContactEmail?: string;
  jobFeeNote?: string;
  jobVerifiedEmployer?: boolean;
}

export interface Scenario {
  id: string;
  title: string;
  type: ScenarioTypeValue;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  isPhishing: boolean;
  explanation: string;
  content: ScenarioContent;
  suspiciousElements: SuspiciousElement[];
}

export interface SimulatorProps {
  scenario: Scenario;
  flaggedElements: string[];
  submitted: boolean;
  onToggleFlag: (id: string) => void;
}

export function HighlightText({
  text,
  elementsList,
  flaggedElements,
  submitted,
  isPhishing,
  onToggleFlag,
  textClass = 'font-serif',
}: {
  text: string;
  elementsList: SuspiciousElement[];
  flaggedElements: string[];
  submitted: boolean;
  isPhishing: boolean;
  onToggleFlag: (id: string) => void;
  textClass?: string;
}) {
  if (!text || elementsList.length === 0) {
    return <span className={textClass}>{text}</span>;
  }

  const sortedEls = [...elementsList].sort((a, b) => b.target.length - a.target.length);

  let textParts = [{ text, isTarget: false, id: '', label: '', explanation: '' }];

  sortedEls.forEach((el) => {
    if (!el.target) return;
    const newParts: typeof textParts = [];
    textParts.forEach((part) => {
      if (part.isTarget) {
        newParts.push(part);
        return;
      }

      const index = part.text.indexOf(el.target);
      if (index === -1) {
        newParts.push(part);
      } else {
        if (index > 0) {
          newParts.push({
            text: part.text.substring(0, index),
            isTarget: false,
            id: '',
            label: '',
            explanation: '',
          });
        }
        newParts.push({
          text: el.target,
          isTarget: true,
          id: el.id,
          label: el.label,
          explanation: el.explanation,
        });
        if (index + el.target.length < part.text.length) {
          newParts.push({
            text: part.text.substring(index + el.target.length),
            isTarget: false,
            id: '',
            label: '',
            explanation: '',
          });
        }
      }
    });
    textParts = newParts;
  });

  return (
    <span className={textClass}>
      {textParts.map((part, idx) => {
        if (part.isTarget) {
          const isFlagged = flaggedElements.includes(part.id);

          let classes = 'phishing-highlight-target';
          if (isFlagged) classes += ' flagged';

          if (submitted) {
            if (isPhishing) {
              classes += ' reveal-correct';
            } else {
              classes += ' reveal-missed';
            }
          }

          return (
            <span
              key={idx}
              onClick={() => !submitted && onToggleFlag(part.id)}
              className={classes}
              title={
                submitted
                  ? `${part.label}: ${part.explanation}`
                  : 'Click to flag as suspicious'
              }
            >
              {part.text}
            </span>
          );
        }
        return <span key={idx}>{part.text}</span>;
      })}
    </span>
  );
}
