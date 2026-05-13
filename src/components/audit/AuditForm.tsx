"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { auditFormSchema, AuditFormValues, defaultValues } from "@/lib/schema";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useRouter } from "next/navigation";

const TOOLS = [
  { id: "chatgpt", name: "ChatGPT" },
  { id: "claude", name: "Claude" },
  { id: "cursor", name: "Cursor" },
  { id: "copilot", name: "GitHub Copilot" },
  { id: "gemini", name: "Gemini" },
  { id: "openaiApi", name: "OpenAI API" },
  { id: "anthropicApi", name: "Anthropic API" },
  { id: "windsurf", name: "Windsurf" },
];

export function AuditForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const totalSteps = 3;

  const form = useForm<AuditFormValues>({
    resolver: zodResolver(auditFormSchema),
    defaultValues,
  });

  const [isHydrated, setIsHydrated] = useState(false);

  // Auto-save to localStorage
  useEffect(() => {
    const saved = localStorage.getItem("auditForm");
    if (saved) {
      const parsed = JSON.parse(saved);
      form.reset(parsed);
    }
    setIsHydrated(true);
  }, [form]);

  useEffect(() => {
    const subscription = form.watch((value) => {
      localStorage.setItem("auditForm", JSON.stringify(value));
    });
    return () => subscription.unsubscribe();
  }, [form]);

  const nextStep = async () => {
    let fieldsToValidate: any[] = [];
    if (step === 1) fieldsToValidate = ["teamSize", "startupStage", "primaryUseCase"];
    if (step === 2) fieldsToValidate = ["selectedTools"];
    
    const isValid = await form.trigger(fieldsToValidate);
    if (isValid) {
      setStep((s) => Math.min(s + 1, totalSteps));
    }
  };

  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const onSubmit = async (data: AuditFormValues) => {
    // Navigate to analyzing/results
    localStorage.setItem("auditResultsPending", JSON.stringify(data));
    router.push("/results");
  };

  const selectedTools = form.watch("selectedTools") || [];

  const toggleTool = (toolId: string) => {
    const current = new Set(selectedTools);
    if (current.has(toolId)) current.delete(toolId);
    else current.add(toolId);
    form.setValue("selectedTools", Array.from(current), { shouldValidate: true });
  };

  if (!isHydrated) {
    return (
      <div className="w-full max-w-2xl mx-auto pt-10 pb-20 flex justify-center">
        <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto pt-10 pb-20">
      <div className="mb-8">
        <Progress value={(step / totalSteps) * 100} className="h-2" />
        <div className="flex justify-between mt-2 text-sm text-slate-500">
          <span>Step {step} of {totalSteps}</span>
        </div>
      </div>

      <Card className="border-slate-100 shadow-xl shadow-primary/5">
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle className="text-2xl">
              {step === 1 && "Tell us about your startup"}
              {step === 2 && "Which tools do you use?"}
              {step === 3 && "Tool details"}
            </CardTitle>
            <CardDescription>
              {step === 1 && "We need this context to make accurate recommendations."}
              {step === 2 && "Select all the AI tools currently in your stack."}
              {step === 3 && "Enter your current plans and seats to calculate savings."}
            </CardDescription>
          </CardHeader>
          
          <CardContent className="min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                {step === 1 && (
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <Label>Team Size</Label>
                      <RadioGroup
                        onValueChange={(val) => form.setValue("teamSize", val)}
                        defaultValue={form.getValues("teamSize")}
                        className="grid grid-cols-2 gap-4"
                      >
                        {["1-3", "4-10", "11-50", "50+"].map((size) => (
                          <div key={size} className="flex items-center space-x-2 border p-4 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                            <RadioGroupItem value={size} id={`size-${size}`} />
                            <Label htmlFor={`size-${size}`} className="cursor-pointer">{size}</Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    <div className="space-y-3">
                      <Label>Startup Stage</Label>
                      <Select onValueChange={(val) => form.setValue("startupStage", val as string)} defaultValue={form.getValues("startupStage") || ""}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your stage" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="bootstrapped">Bootstrapped</SelectItem>
                          <SelectItem value="preseed">Pre-Seed</SelectItem>
                          <SelectItem value="seed">Seed</SelectItem>
                          <SelectItem value="seriesA">Series A+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-3">
                      <Label>Primary Use Case</Label>
                      <Select onValueChange={(val) => form.setValue("primaryUseCase", val as string)} defaultValue={form.getValues("primaryUseCase") || ""}>
                        <SelectTrigger>
                          <SelectValue placeholder="What do you build?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="software">Software Engineering</SelectItem>
                          <SelectItem value="content">Content Creation</SelectItem>
                          <SelectItem value="data">Data Analysis</SelectItem>
                          <SelectItem value="general">General Operations</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="grid grid-cols-2 gap-4">
                    {TOOLS.map((tool) => {
                      const isSelected = selectedTools.includes(tool.id);
                      return (
                        <div
                          key={tool.id}
                          onClick={() => toggleTool(tool.id)}
                          className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                            isSelected ? "border-primary bg-primary/5 shadow-sm" : "border-slate-100 hover:border-primary/30"
                          }`}
                        >
                          <div className="font-medium text-slate-900">{tool.name}</div>
                        </div>
                      );
                    })}
                    {form.formState.errors.selectedTools && (
                      <div className="col-span-2 text-sm text-red-500">Please select at least one tool.</div>
                    )}
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-8">
                    {selectedTools.length === 0 ? (
                      <div className="text-center text-slate-500 py-10">No tools selected. Go back and select some tools.</div>
                    ) : (
                      selectedTools.map((toolId) => {
                        const tool = TOOLS.find((t) => t.id === toolId);
                        return (
                          <div key={toolId} className="p-5 border border-slate-100 rounded-xl bg-slate-50/50 space-y-4">
                            <h4 className="font-semibold text-slate-900">{tool?.name}</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                              <div className="space-y-2">
                                <Label>Current Plan</Label>
                                <Select 
                                  onValueChange={(val) => form.setValue(`${toolId}.plan` as any, val as string)}
                                  defaultValue={form.getValues(`${toolId}.plan` as any) || ""}
                                >
                                  <SelectTrigger className="bg-white">
                                    <SelectValue placeholder="Plan" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="free">Free</SelectItem>
                                    <SelectItem value="pro">Pro/Plus</SelectItem>
                                    <SelectItem value="team">Team/Business</SelectItem>
                                    <SelectItem value="enterprise">Enterprise</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="space-y-2">
                                <Label>Monthly Spend ($)</Label>
                                <Input 
                                  type="number" 
                                  placeholder="0" 
                                  className="bg-white"
                                  {...form.register(`${toolId}.spend` as any, { valueAsNumber: true })} 
                                />
                              </div>
                              <div className="space-y-2">
                                <Label>Active Seats</Label>
                                <Input 
                                  type="number" 
                                  placeholder="1" 
                                  className="bg-white"
                                  {...form.register(`${toolId}.seats` as any, { valueAsNumber: true })} 
                                />
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </CardContent>
          
          <CardFooter className="flex justify-between border-t border-slate-100 pt-6">
            <Button type="button" variant="outline" onClick={prevStep} disabled={step === 1}>
              Back
            </Button>
            {step < totalSteps ? (
              <Button type="button" onClick={nextStep} className="bg-primary text-white hover:bg-primary/90">
                Continue
              </Button>
            ) : (
              <Button type="submit" className="bg-primary text-white hover:bg-primary/90">
                Run Audit
              </Button>
            )}
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
