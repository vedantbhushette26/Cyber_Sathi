'use client';

import { BadgeCheck, Briefcase, Building2, Clock, IndianRupee, Mail, MapPin } from 'lucide-react';
import { HighlightText, SimulatorProps } from './SimulatorHighlight';

export default function JobOfferSimulator({
  scenario,
  flaggedElements,
  submitted,
  onToggleFlag,
}: SimulatorProps) {
  const { content, suspiciousElements, isPhishing } = scenario;
  const isNaukri = content.jobPlatform === 'Naukri';
  const title = content.jobTitle || scenario.title;
  const company = content.jobCompany || content.company || 'Hiring Organization';
  const location = content.jobLocation || 'India (Remote / Hybrid)';
  const salary = content.jobSalary || 'Not disclosed';
  const posted = content.jobPosted || 'Posted 2 hours ago';
  const contactEmail = content.jobContactEmail || content.sender || '';
  const description = content.jobDescription || content.body || '';
  const requirements = content.jobRequirements || [];

  return (
    <div className="border border-ink bg-white w-full max-w-2xl mx-auto shadow-none font-sans overflow-hidden text-zinc-900">
      {/* Platform Header Strip */}
      <div
        className={`px-4 py-2.5 flex items-center justify-between text-white ${
          isNaukri ? 'bg-[#275df5]' : 'bg-[#0a66c2]'
        }`}
      >
        <div className="flex items-center gap-2">
          <Briefcase className="w-4 h-4" />
          <span className="text-xs font-bold tracking-wide uppercase">
            {isNaukri ? 'Naukri Job Portal' : 'LinkedIn Jobs'}
          </span>
        </div>
        <span className="text-[10px] font-mono opacity-90">{posted}</span>
      </div>

      {/* Job Post Header */}
      <div className="p-5 border-b border-zinc-200 space-y-4">
        <div className="flex items-start gap-3.5">
          <div className="w-12 h-12 bg-zinc-100 border border-zinc-300 flex items-center justify-center shrink-0">
            <Building2 className="w-6 h-6 text-zinc-700" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-bold text-zinc-900 leading-snug">
              <HighlightText
                text={title}
                elementsList={suspiciousElements}
                flaggedElements={flaggedElements}
                submitted={submitted}
                isPhishing={isPhishing}
                onToggleFlag={onToggleFlag}
                textClass="text-lg font-bold text-zinc-900"
              />
            </h3>
            <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-zinc-700">
              <span className="inline-flex items-center gap-1 font-semibold">
                <HighlightText
                  text={company}
                  elementsList={suspiciousElements}
                  flaggedElements={flaggedElements}
                  submitted={submitted}
                  isPhishing={isPhishing}
                  onToggleFlag={onToggleFlag}
                  textClass="font-semibold text-zinc-800"
                />
                {content.jobVerifiedEmployer && (
                  <BadgeCheck className="w-4 h-4 text-[#0a66c2] inline" />
                )}
              </span>
              <span className="text-zinc-400">•</span>
              <span className="inline-flex items-center gap-1 text-zinc-600">
                <MapPin className="w-3.5 h-3.5" />
                {location}
              </span>
            </div>
          </div>
        </div>

        {/* Metadata Pills: Salary, Contact Email, Fee/Timeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-zinc-50 border border-zinc-200 p-3 text-xs">
          <div className="flex items-start gap-2">
            <IndianRupee className="w-4 h-4 text-zinc-600 shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] uppercase tracking-wider text-zinc-500 block font-semibold">
                Compensation / Package
              </span>
              <HighlightText
                text={salary}
                elementsList={suspiciousElements}
                flaggedElements={flaggedElements}
                submitted={submitted}
                isPhishing={isPhishing}
                onToggleFlag={onToggleFlag}
                textClass="font-bold text-zinc-900"
              />
            </div>
          </div>

          {contactEmail && (
            <div className="flex items-start gap-2">
              <Mail className="w-4 h-4 text-zinc-600 shrink-0 mt-0.5" />
              <div className="min-w-0">
                <span className="text-[10px] uppercase tracking-wider text-zinc-500 block font-semibold">
                  Recruiter Contact
                </span>
                <HighlightText
                  text={contactEmail}
                  elementsList={suspiciousElements}
                  flaggedElements={flaggedElements}
                  submitted={submitted}
                  isPhishing={isPhishing}
                  onToggleFlag={onToggleFlag}
                  textClass="font-mono text-[11px] text-zinc-900 break-all"
                />
              </div>
            </div>
          )}

          {content.jobFeeNote && (
            <div className="sm:col-span-2 flex items-start gap-2 border-t border-zinc-200 pt-2 mt-0.5">
              <Clock className="w-4 h-4 text-zinc-600 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] uppercase tracking-wider text-zinc-500 block font-semibold">
                  Application / Onboarding Note
                </span>
                <HighlightText
                  text={content.jobFeeNote}
                  elementsList={suspiciousElements}
                  flaggedElements={flaggedElements}
                  submitted={submitted}
                  isPhishing={isPhishing}
                  onToggleFlag={onToggleFlag}
                  textClass="text-xs font-medium text-zinc-900"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Job Description & Requirements */}
      <div className="p-5 space-y-4 max-h-[340px] overflow-y-auto">
        {description && (
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1.5">
              About the Role
            </h4>
            <div className="text-sm text-zinc-800 leading-relaxed whitespace-pre-line">
              <HighlightText
                text={description}
                elementsList={suspiciousElements}
                flaggedElements={flaggedElements}
                submitted={submitted}
                isPhishing={isPhishing}
                onToggleFlag={onToggleFlag}
                textClass="font-sans text-sm text-zinc-800"
              />
            </div>
          </div>
        )}

        {requirements.length > 0 && (
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
              Requirements & Documents
            </h4>
            <ul className="space-y-1.5 list-disc pl-5 text-sm text-zinc-800">
              {requirements.map((req, idx) => (
                <li key={idx} className="leading-relaxed">
                  <HighlightText
                    text={req}
                    elementsList={suspiciousElements}
                    flaggedElements={flaggedElements}
                    submitted={submitted}
                    isPhishing={isPhishing}
                    onToggleFlag={onToggleFlag}
                    textClass="font-sans text-sm text-zinc-800"
                  />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Visual Action Bar */}
      <div className="bg-zinc-50 border-t border-zinc-200 px-5 py-3 flex items-center justify-between gap-3">
        <span className="text-[11px] text-zinc-500">
          {content.jobVerifiedEmployer ? 'Verified Employer Profile' : 'External Job Listing'}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled
            className="px-4 py-1.5 rounded-full border border-zinc-400 text-zinc-700 text-xs font-bold cursor-not-allowed opacity-75"
          >
            Save
          </button>
          <button
            type="button"
            disabled
            className={`px-5 py-1.5 rounded-full text-white text-xs font-bold cursor-not-allowed opacity-90 ${
              isNaukri ? 'bg-[#275df5]' : 'bg-[#0a66c2]'
            }`}
          >
            Easy Apply
          </button>
        </div>
      </div>
    </div>
  );
}
