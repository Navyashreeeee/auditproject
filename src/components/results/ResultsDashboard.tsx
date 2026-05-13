"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { runAudit, AuditResults } from "@/lib/auditEngine";
import { HealthScore } from "./HealthScore";
import { RecommendationCard } from "./RecommendationCard";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from "recharts";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Share2 } from "lucide-react";
import { LeadCaptureModal } from "./LeadCaptureModal";
import { generateSummary } from "@/app/actions";

export function ResultsDashboard() {
  const router = useRouter();
  const [results, setResults] = useState<AuditResults | null>(null);
  const [loading, setLoading] = useState(true);
  const [showLeadCapture, setShowLeadCapture] = useState(false);
  const [aiSummary, setAiSummary] = useState<string>("");
  const [generatingSummary, setGeneratingSummary] = useState(false);

  useEffect(() => {
    const data = localStorage.getItem("auditResultsPending");
    if (!data) {
      router.push("/audit");
      return;
    }

    try {
      const parsed = JSON.parse(data);
      const res = runAudit(parsed);
      setResults(res);
      setLoading(false);
    } catch (e) {
      router.push("/audit");
    }
  }, [router]);

  if (loading || !results) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
          <p className="mt-4 text-slate-500 font-medium">Analyzing your AI stack...</p>
        </div>
      </div>
    );
  }

  const chartData = [
    { name: "Current Spend", amount: results.currentMonthlySpend, fill: "#cbd5e1" },
    { name: "Optimized Spend", amount: results.optimizedMonthlySpend, fill: "#8b5cf6" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Your Audit Results</h1>
          <p className="text-slate-500 mt-1">Here is the analysis of your AI tool spending.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="bg-white" onClick={() => setShowLeadCapture(true)}>
            <Share2 className="w-4 h-4 mr-2" /> Share Report
          </Button>
          <Button className="bg-primary hover:bg-primary/90 text-white" onClick={() => setShowLeadCapture(true)}>
            <Download className="w-4 h-4 mr-2" /> Email Full Audit
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-8">
          <HealthScore score={results.healthScore} />
          
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h3 className="font-semibold text-slate-900 mb-6">Spend Comparison (Monthly)</h3>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} tickFormatter={(val) => `$${val}`} />
                  <RechartsTooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="amount" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 flex justify-between items-center pt-4 border-t border-slate-100">
              <span className="text-slate-500 text-sm">Potential Annual Savings</span>
              <span className="text-xl font-bold text-green-500">${results.annualSavings.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 lg:p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Actionable Recommendations</h2>
            
            {results.isOptimized ? (
              <div className="text-center py-12 bg-green-50 rounded-xl border border-green-100">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🎉</span>
                </div>
                <h3 className="text-lg font-bold text-green-900 mb-2">Your stack is highly optimized!</h3>
                <p className="text-green-700 max-w-md mx-auto">We couldn't find any significant overspending based on your inputs. Keep up the good work!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {results.recommendations.map((rec) => (
                  <RecommendationCard key={rec.id} rec={rec} />
                ))}
              </div>
            )}
          </div>
          
          {/* AI Summary */}
          <div className="bg-gradient-to-br from-slate-50 to-primary/5 rounded-2xl border border-slate-200 shadow-sm p-6 lg:p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
            <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
              <span className="text-primary">✨</span> AI Executive Summary
            </h3>
            <div className="bg-white/60 backdrop-blur-sm p-4 rounded-xl border border-white/50 relative z-10">
              {aiSummary ? (
                <p className="text-slate-700 leading-relaxed text-sm whitespace-pre-wrap">{aiSummary}</p>
              ) : (
                <>
                  <p className="text-slate-600 leading-relaxed text-sm">
                    Unlock your AI-generated executive summary. We'll analyze your specific setup and provide a founder-friendly report on optimization opportunities.
                  </p>
                  <Button 
                    onClick={async () => {
                      setGeneratingSummary(true);
                      try {
                        const summary = await generateSummary(results);
                        setAiSummary(summary);
                      } catch (error) {
                        console.error(error);
                      } finally {
                        setGeneratingSummary(false);
                      }
                    }} 
                    disabled={generatingSummary}
                    className="mt-4 w-full bg-slate-900 hover:bg-slate-800 text-white"
                  >
                    {generatingSummary ? "Generating..." : "Generate Full Report"} <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {showLeadCapture && (
        <LeadCaptureModal 
          isOpen={showLeadCapture} 
          onClose={() => setShowLeadCapture(false)} 
          results={results} 
        />
      )}
    </div>
  );
}
