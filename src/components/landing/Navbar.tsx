import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-white font-bold text-xl leading-none">S</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">StackSpend <span className="text-primary">AI</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Features</Link>
          <Link href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">How it works</Link>
          <Link href="#testimonials" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Wall of Love</Link>
          <Link href="#faq" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">FAQ</Link>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/audit">
            <Button className="bg-primary hover:bg-primary/90 text-white shadow-sm rounded-full px-6">
              Run Free Audit
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
