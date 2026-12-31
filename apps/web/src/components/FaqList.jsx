import React from 'react';
import { ChevronDown } from 'lucide-react';

// Questions that open on a click. The answers are always part of the page, so Google can read them too.
// group keeps one answer open at a time.
const FaqList = ({ faqs, group }) => (
  <div className="flex flex-col gap-4">
    {faqs.map(({ question, answer }) => (
      <details
        key={question}
        name={group}
        className="group/faq bg-white/90 border border-[#B5D4F4] rounded-2xl px-6 open:border-[hsl(var(--primary))] transition-colors"
      >
        <summary className="flex items-center justify-between gap-4 py-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-[#042C53] hover:text-[#185FA5]">
          <h3 className="font-medium text-left text-base sm:text-lg">{question}</h3>
          <ChevronDown className="w-5 h-5 shrink-0 transition-transform group-open/faq:rotate-180" aria-hidden="true" />
        </summary>
        <p className="text-[#185FA5] font-light leading-relaxed pb-6 text-base">{answer}</p>
      </details>
    ))}
  </div>
);

export default FaqList;
