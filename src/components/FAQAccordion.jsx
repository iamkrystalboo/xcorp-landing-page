import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle(index);
    }
  };

  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="border border-[var(--border)] rounded-xl overflow-hidden">
          <button
            onClick={() => toggle(i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            aria-expanded={openIndex === i}
            className="flex items-center justify-between w-full px-6 py-4 text-left text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition-colors"
          >
            {item.question}
            <ChevronDown size={16} className={`text-[var(--text-muted)] transition-transform duration-200 ${openIndex === i ? 'rotate-180' : ''}`} />
          </button>
          <div className={`overflow-hidden transition-all duration-200 ${openIndex === i ? 'max-h-96' : 'max-h-0'}`}>
            <div className="px-6 pb-4 text-sm text-[var(--text-secondary)] leading-relaxed">
              {item.answer}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
