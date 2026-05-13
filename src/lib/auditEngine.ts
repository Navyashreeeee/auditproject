import { AuditFormValues } from "./schema";

export interface Recommendation {
  id: string;
  tool: string;
  action: string;
  explanation: string;
  savingsMonthly: number;
  type: "downgrade" | "consolidate" | "cancel" | "consultation";
}

export interface AuditResults {
  healthScore: number;
  currentMonthlySpend: number;
  optimizedMonthlySpend: number;
  monthlySavings: number;
  annualSavings: number;
  recommendations: Recommendation[];
  needsConsultation: boolean;
  isOptimized: boolean;
}

export function runAudit(data: AuditFormValues): AuditResults {
  const recommendations: Recommendation[] = [];
  let currentSpend = 0;
  let optimizedSpend = 0;
  let healthScore = 100;

  const teamSize = data.teamSize; // "1-3", "4-10", "11-50", "50+"
  const tools = data.selectedTools || [];

  // Helper to get tool data safely
  const getTool = (key: keyof AuditFormValues) => data[key] as any;

  // Calculate current spend
  tools.forEach(toolKey => {
    const t = getTool(toolKey as any);
    if (t?.spend) {
      currentSpend += t.spend;
    }
  });

  optimizedSpend = currentSpend; // will subtract savings

  // Rule 1: ChatGPT Team for small teams
  if (tools.includes("chatgpt")) {
    const cg = getTool("chatgpt");
    if (cg?.plan === "team" && teamSize === "1-3") {
      const seats = cg.seats || 2;
      // ChatGPT Team is $30/mo/user. Plus is $20/mo/user.
      const saving = seats * 10;
      recommendations.push({
        id: "chatgpt-downgrade",
        tool: "ChatGPT",
        action: "Downgrade to Plus",
        explanation: "Your team size is small enough that individual Plus accounts are cheaper than a Team workspace without losing core capabilities.",
        savingsMonthly: saving,
        type: "downgrade"
      });
      healthScore -= 10;
      optimizedSpend -= saving;
    }
  }

  // Rule 2: Cursor Business for 1 seat
  if (tools.includes("cursor")) {
    const cursor = getTool("cursor");
    if (cursor?.plan === "enterprise" || cursor?.plan === "team") {
      const seats = cursor.seats || 1;
      if (seats === 1) {
        // Business is $40, Pro is $20
        const saving = 20;
        recommendations.push({
          id: "cursor-downgrade",
          tool: "Cursor",
          action: "Downgrade to Pro",
          explanation: "You are paying for a Team/Business tier but only using 1 seat. The Pro tier provides all the AI features for a single developer.",
          savingsMonthly: saving,
          type: "downgrade"
        });
        healthScore -= 10;
        optimizedSpend -= saving;
      }
    }
  }

  // Rule 3: Duplicate Coding Assistants (Cursor + Copilot)
  if (tools.includes("cursor") && tools.includes("copilot")) {
    const copilot = getTool("copilot");
    const cursor = getTool("cursor");
    // Recommend canceling copilot if they have cursor
    if (copilot?.spend) {
      recommendations.push({
        id: "duplicate-code-assistants",
        tool: "GitHub Copilot",
        action: "Cancel Copilot (Keep Cursor)",
        explanation: "Cursor has built-in code completion and generation that makes GitHub Copilot redundant for most workflows.",
        savingsMonthly: copilot.spend,
        type: "cancel"
      });
      healthScore -= 15;
      optimizedSpend -= copilot.spend;
    }
  }

  // Rule 4: Duplicate Chat Models (ChatGPT + Claude)
  if (tools.includes("chatgpt") && tools.includes("claude") && data.primaryUseCase !== "content") {
    const claude = getTool("claude");
    const cg = getTool("chatgpt");
    if (claude?.spend && cg?.spend) {
      // Recommend dropping the cheaper one or just Claude
      const saving = Math.min(claude.spend, cg.spend);
      const toolToDrop = claude.spend < cg.spend ? "Claude" : "ChatGPT";
      recommendations.push({
        id: "duplicate-chat",
        tool: toolToDrop,
        action: `Consolidate accounts`,
        explanation: "You are paying for multiple frontier models. Unless you have specific workflows requiring both, consolidating to one will save money.",
        savingsMonthly: saving,
        type: "consolidate"
      });
      healthScore -= 15;
      optimizedSpend -= saving;
    }
  }

  // Cap health score to 0
  healthScore = Math.max(0, healthScore);
  
  const monthlySavings = currentSpend - optimizedSpend;
  
  // Rule 5: Credex Consultation
  let needsConsultation = false;
  if (currentSpend > 500) {
    needsConsultation = true;
    recommendations.push({
      id: "credex-consultation",
      tool: "Overall Stack",
      action: "Talk to an Expert",
      explanation: "Your monthly AI spend exceeds $500. A consultation with Credex can help you negotiate enterprise contracts or switch to API-based usage.",
      savingsMonthly: 0,
      type: "consultation"
    });
  }

  return {
    healthScore,
    currentMonthlySpend: currentSpend,
    optimizedMonthlySpend: optimizedSpend,
    monthlySavings,
    annualSavings: monthlySavings * 12,
    recommendations,
    needsConsultation,
    isOptimized: monthlySavings < 10 && !needsConsultation
  };
}
