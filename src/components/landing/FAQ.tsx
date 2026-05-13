export function FAQ() {
  const faqs = [
    {
      question: "How does the audit engine work?",
      answer: "Our rule-based engine cross-references your current stack, team size, and usage against the pricing models of major AI tools. It deterministically identifies overlaps, unused seats, and cheaper alternatives."
    },
    {
      question: "Is this tool completely free?",
      answer: "Yes, the initial audit is 100% free. If you have a complex enterprise stack with over $500/mo in spend, we offer a consultation with Credex to help implement the savings."
    },
    {
      question: "Do you use AI to calculate savings?",
      answer: "No. We use a deterministic, math-based rules engine. This ensures our recommendations are 100% accurate, financially logical, and never hallucinated."
    },
    {
      question: "Which tools do you currently support?",
      answer: "We currently audit ChatGPT, Claude, Cursor, GitHub Copilot, Gemini, OpenAI API, Anthropic API, and Windsurf."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">Frequently asked questions</h2>
        </div>
        
        <div className="space-y-8">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-slate-100 pb-8">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{faq.question}</h3>
              <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
