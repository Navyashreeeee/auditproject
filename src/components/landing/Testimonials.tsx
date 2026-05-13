export function Testimonials() {
  const testimonials = [
    {
      quote: "StackSpend found that we were paying for 12 inactive GitHub Copilot seats and duplicate ChatGPT Team accounts. We saved $3,200 annually in about two minutes.",
      author: "Sarah Chen",
      role: "CTO, FinTech Startup",
      initials: "SC",
    },
    {
      quote: "The rule-based recommendations are incredibly precise. It told us to switch 3 of our developers from Claude Pro to API usage, cutting our bill by 40% without losing features.",
      author: "James Wilson",
      role: "Founder, AI Tools Co",
      initials: "JW",
    },
    {
      quote: "A must-have for any seed-stage startup. It's like having a fractional CFO who actually understands the difference between Cursor and Windsurf.",
      author: "Elena Rodriguez",
      role: "VP Engineering",
      initials: "ER",
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">Loved by startup founders</h2>
          <p className="mt-4 text-lg text-slate-600">See how other teams are optimizing their AI spend.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm relative">
              <div className="absolute -top-4 -left-4 text-6xl text-primary/10 font-serif">"</div>
              <p className="text-slate-700 mb-6 relative z-10">{testimonial.quote}</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                  {testimonial.initials}
                </div>
                <div>
                  <div className="font-semibold text-slate-900 text-sm">{testimonial.author}</div>
                  <div className="text-slate-500 text-xs">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
