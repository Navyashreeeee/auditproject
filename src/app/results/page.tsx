import { ResultsDashboard } from "@/components/results/ResultsDashboard";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ResultsPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="p-6">
        <Link href="/audit" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to audit
        </Link>
      </div>
      <ResultsDashboard />
    </div>
  );
}
