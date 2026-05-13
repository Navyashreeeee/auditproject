import { AuditForm } from "@/components/audit/AuditForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AuditPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="p-6">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to home
        </Link>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">AI Stack Audit</h1>
          <p className="text-slate-500 mt-2">Let's find your hidden savings.</p>
        </div>
        <AuditForm />
      </div>
    </div>
  );
}
