import { Brain, DollarSign, Target, ShieldCheck } from "lucide-react";

export function Features() {
  const features = [
    {
      title: "Identify Redundant Tools",
      description: "Stop paying for multiple tools that do the exact same thing. We map out overlapping capabilities across your stack.",
      icon: <Brain className="w-6 h-6 text-primary" />,
    },
    {
      title: "Optimize Plan Tiers",
      description: "Are you paying for Enterprise when Pro is enough? We analyze your team size and usage to recommend the right tiers.",
      icon: <Target className="w-6 h-6 text-primary" />,
    },
    {
      title: "Consolidate Seats",
      description: "Find inactive seats and unused licenses across Cursor, Copilot, and ChatGPT. Consolidate them instantly.",
      icon: <ShieldCheck className="w-6 h-6 text-primary" />,
    },
    {
      title: "Switch to API Pricing",
      description: "Sometimes it's cheaper to use the API instead of a monthly subscription. We calculate the break-even points for you.",
      icon: <DollarSign className="w-6 h-6 text-primary" />,
    },
  ];

  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Everything you need to optimize your AI stack</h2>
          <p className="mt-4 text-lg text-slate-600">Our rule-based engine acts like a fractional CFO for your AI tools, finding hidden savings without compromising productivity.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <div key={index} className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:border-primary/20 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-white border border-slate-100 shadow-sm flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
