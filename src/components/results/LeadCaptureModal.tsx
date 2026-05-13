"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { AuditResults } from "@/lib/auditEngine";

import { saveLeadAndSendEmail } from "@/app/actions";
import { useRouter } from "next/navigation";

export function LeadCaptureModal({ 
  isOpen, 
  onClose,
  results
}: { 
  isOpen: boolean; 
  onClose: () => void;
  results: AuditResults;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [reportSlug, setReportSlug] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const company = formData.get("company") as string;
    const role = formData.get("role") as string;

    const res = await saveLeadAndSendEmail(email, company, role, results);
    
    setLoading(false);
    if (res.success && res.slug) {
      setSuccess(true);
      setReportSlug(res.slug);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white border-slate-100">
        <DialogHeader>
          <DialogTitle className="text-xl">Get your full audit report</DialogTitle>
          <DialogDescription>
            Enter your details to receive the AI summary and shareable link.
          </DialogDescription>
        </DialogHeader>
        
        {success ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto text-3xl">
              ✓
            </div>
            <h3 className="font-semibold text-slate-900">Report Generated!</h3>
            <p className="text-slate-500 text-sm">We've sent the detailed audit to your email.</p>
            <Button onClick={() => reportSlug ? router.push(`/report/${reportSlug}`) : onClose()} className="w-full mt-4 bg-primary hover:bg-primary/90 text-white">
              View Report Now
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="email">Work Email</Label>
              <Input id="email" name="email" type="email" placeholder="founder@startup.com" required className="bg-slate-50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company">Company Name</Label>
              <Input id="company" name="company" type="text" placeholder="Acme Inc." required className="bg-slate-50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Your Role</Label>
              <Input id="role" name="role" type="text" placeholder="CTO, Founder, etc." required className="bg-slate-50" />
            </div>
            
            <Button type="submit" disabled={loading} className="w-full mt-6 bg-primary hover:bg-primary/90 text-white">
              {loading ? "Generating Report..." : "Email Me My Audit"}
            </Button>
            <p className="text-xs text-center text-slate-400 mt-2">
              By submitting, you agree to our Terms and Privacy Policy.
            </p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
