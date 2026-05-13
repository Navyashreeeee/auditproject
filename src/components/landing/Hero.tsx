"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-slate-50 to-white pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-40 -left-40 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
              <span className="flex h-2 w-2 rounded-full bg-primary"></span>
              Join 1,000+ startups optimizing their AI stack
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 leading-[1.1]"
          >
            Stop Overpaying <br className="hidden md:block" />
            for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">AI Tools</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Instantly audit your ChatGPT, Claude, Cursor, and Copilot spend and discover hidden savings for your startup.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/audit">
              <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 transition-all hover:scale-105">
                Run Free Audit <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-green-500" /> No credit card required
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-green-500" /> Takes 2 minutes
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-green-500" /> Actionable insights
            </div>
          </motion.div>
        </div>

        {/* Animated Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-20 mx-auto max-w-5xl"
        >
          <div className="rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden">
            <div className="h-12 bg-slate-50 border-b border-slate-100 flex items-center px-4 gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <div className="mx-auto bg-white border border-slate-200 text-xs text-slate-400 px-24 py-1 rounded-md">
                stackspend.ai/report/demo
              </div>
            </div>
            <div className="p-8 bg-slate-50/50">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="col-span-2 space-y-6">
                  <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
                    <div>
                      <h3 className="text-slate-500 text-sm font-medium mb-1">Potential Annual Savings</h3>
                      <div className="text-4xl font-bold text-slate-900">$4,200</div>
                    </div>
                    <div className="w-16 h-16 rounded-full border-4 border-green-500 flex items-center justify-center bg-green-50">
                      <span className="text-green-600 font-bold">92</span>
                    </div>
                  </div>
                  
                  <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                    <h3 className="font-semibold text-slate-900 mb-4">Optimization Opportunities</h3>
                    <div className="space-y-4">
                      {[
                        { tool: "ChatGPT Team", action: "Downgrade to Plus", savings: "$360/yr", color: "bg-green-100 text-green-700" },
                        { tool: "GitHub Copilot", action: "Remove 3 inactive seats", savings: "$684/yr", color: "bg-blue-100 text-blue-700" },
                        { tool: "Claude Pro", action: "Consolidate duplicate accounts", savings: "$240/yr", color: "bg-purple-100 text-purple-700" }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-100">
                          <div className="flex flex-col">
                            <span className="font-medium text-slate-900 text-sm">{item.tool}</span>
                            <span className="text-slate-500 text-xs">{item.action}</span>
                          </div>
                          <span className={`text-xs font-semibold px-2 py-1 rounded-md ${item.color}`}>{item.savings}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm h-full">
                  <h3 className="font-semibold text-slate-900 mb-4">Spend Breakdown</h3>
                  <div className="space-y-3 mt-8">
                    {[
                      { name: "Code Assistants", pct: "45%", width: "w-[45%]" },
                      { name: "Chat Models", pct: "35%", width: "w-[35%]" },
                      { name: "API Usage", pct: "20%", width: "w-[20%]" }
                    ].map((item, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex justify-between text-xs font-medium text-slate-600">
                          <span>{item.name}</span>
                          <span>{item.pct}</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2">
                          <div className={`bg-primary rounded-full h-2 ${item.width}`}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
