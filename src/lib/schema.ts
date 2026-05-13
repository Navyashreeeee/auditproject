import { z } from "zod";

export const toolSchema = z.object({
  plan: z.string(),
  spend: z.number().min(0).optional(),
  seats: z.number().min(0).optional(),
});

export const auditFormSchema = z.object({
  // Global Fields
  teamSize: z.string().min(1, "Please select a team size"),
  startupStage: z.string().min(1, "Please select a startup stage"),
  primaryUseCase: z.string().min(1, "Please select a primary use case"),
  
  // Tools
  selectedTools: z.array(z.string()).optional(),
  chatgpt: toolSchema.optional(),
  claude: toolSchema.optional(),
  cursor: toolSchema.optional(),
  copilot: toolSchema.optional(),
  gemini: toolSchema.optional(),
  openaiApi: toolSchema.optional(),
  anthropicApi: toolSchema.optional(),
  windsurf: toolSchema.optional(),
});

export type AuditFormValues = z.infer<typeof auditFormSchema>;

export const defaultValues: AuditFormValues = {
  teamSize: "",
  startupStage: "",
  primaryUseCase: "",
  selectedTools: [],
};
