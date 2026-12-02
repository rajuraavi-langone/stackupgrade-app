import { useState } from 'react';
import { MessageSquare, PhoneCall, X, Send } from 'lucide-react';
import { INSTITUTE_CONTACT, QUICK_SUPPORT_ANSWERS } from '../data/instituteData';

interface SupportWidgetProps {
  onOpenEnquire: () => void;
}

export function SupportWidget({ onOpenEnquire }: SupportWidgetProps) {
  const [chatOpen, setChatOpen] = useState(false);
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>(QUICK_SUPPORT_ANSWERS[0].id);

  const selectedAnswer =
    QUICK_SUPPORT_ANSWERS.find((item) => item.id === selectedQuestionId) ||
    QUICK_SUPPORT_ANSWERS[0];

  const whatsappUrl = `https://wa.me/${INSTITUTE_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hi StackSoul, I would like details on upcoming online live batches and syllabus.'
  )}`;

  return (
    <>
      {/* Chat Quick-Help Drawer */}
      {chatOpen && (
        <div
          role="dialog"
          aria-label="StackSoul Quick Support"
          className="fixed bottom-20 right-4 sm:right-6 z-40 w-[calc(100vw-2rem)] max-w-sm bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden"
        >
          <div className="bg-[#0F172A] text-white px-5 py-4 flex items-center justify-between">
            <div>
              <div className="font-display text-sm font-bold">StackSoul Admissions Desk</div>
              <div className="text-xs text-slate-300">24/7 Support · {INSTITUTE_CONTACT.phoneDisplay}</div>
            </div>
            <button
              type="button"
              aria-label="Close support chat"
              onClick={() => setChatOpen(false)}
              className="p-1.5 rounded-lg text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-4">
            <div className="space-y-1.5">
              <div className="text-xs font-mono text-slate-500">Quick Questions</div>
              <div className="flex flex-col gap-1.5">
                {QUICK_SUPPORT_ANSWERS.map((q) => {
                  const active = q.id === selectedQuestionId;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setSelectedQuestionId(q.id)}
                      className={`text-left px-3 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-teal-50/80 border-teal-200 text-[#0F766E]'
                          : 'bg-[#F7F9FC] border-slate-200/70 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {q.question}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#F7F9FC] border border-slate-200/80 rounded-xl p-3.5 text-xs text-slate-700 leading-relaxed">
              {selectedAnswer.answer}
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setChatOpen(false);
                  onOpenEnquire();
                }}
                className="flex-1 py-2.5 px-3 text-xs font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors cursor-pointer"
              >
                Request Callback
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-semibold text-[#0F172A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Restrained Floating Quick Actions */}
      <div className="fixed bottom-4 right-4 sm:right-6 z-30 flex items-center gap-2">
        <button
          type="button"
          aria-label="Chat with StackSoul"
          onClick={() => setChatOpen((prev) => !prev)}
          className="h-10 px-3.5 rounded-xl bg-[#0F1E3D] sm:bg-white border border-slate-900/10 sm:border-slate-200 text-white sm:text-[#0F172A] hover:bg-slate-800 sm:hover:bg-teal-50 shadow-md inline-flex items-center gap-2 text-xs font-semibold transition-colors cursor-pointer"
        >
          <MessageSquare className="w-4 h-4 sm:text-[#0F766E]" />
          <span className="hidden sm:inline">Chat with StackSoul</span>
          <span className="sm:hidden">Quick Help</span>
        </button>

        <button
          type="button"
          onClick={onOpenEnquire}
          className="hidden sm:inline-flex h-10 px-4 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white shadow-md items-center gap-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
        >
          <PhoneCall className="w-3.5 h-3.5" />
          <span>Request Callback</span>
        </button>
      </div>
    </>
  );
}
