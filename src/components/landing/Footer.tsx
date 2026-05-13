import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
            <span className="text-white font-bold text-xs leading-none">S</span>
          </div>
          <span className="text-lg font-bold tracking-tight text-slate-900">StackSpend <span className="text-primary">AI</span></span>
        </div>
        
        <div className="text-slate-500 text-sm">
          © {new Date().getFullYear()} StackSpend AI. Built for startups.
        </div>
        
        <div className="flex gap-6 text-sm text-slate-500">
          <Link href="#" className="hover:text-primary transition-colors">Twitter</Link>
          <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
          <Link href="#" className="hover:text-primary transition-colors">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
