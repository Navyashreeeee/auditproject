"use server";

import Anthropic from "@anthropic-ai/sdk";
import { AuditResults } from "@/lib/auditEngine";

export async function generateSummary(results: AuditResults): Promise<string> {
  const anthropicApiKey = process.env.ANTHROPIC_API_KEY;

  if (!anthropicApiKey) {
    // Fallback template if API key is missing
    return `Based on your AI tool stack, we identified a Health Score of ${results.healthScore}/100 and potential savings of $${results.monthlySavings}/month. 
    You have ${results.recommendations.length} optimization opportunities, including ${results.recommendations.map(r => r.action).join(", ")}. 
    Implementing these recommendations will streamline your workflow and reduce your monthly overhead.`;
  }

  try {
    const anthropic = new Anthropic({ apiKey: anthropicApiKey });

    const prompt = `
    You are a fractional CFO for startups specializing in SaaS and AI tool spend optimization.
    I have an audit result for a startup's AI tool stack.
    Health Score: ${results.healthScore}/100
    Current Spend: $${results.currentMonthlySpend}/mo
    Optimized Spend: $${results.optimizedMonthlySpend}/mo
    Monthly Savings: $${results.monthlySavings}/mo
    Recommendations:
    ${results.recommendations.map(r => `- ${r.tool}: ${r.action} (${r.explanation})`).join('\n')}
    
    Write a highly professional, founder-friendly 100-word executive summary of these results.
    Explain the overspending patterns, optimization opportunities, and efficiency improvements.
    Be financially intelligent and direct. Do not use generic filler.
    `;

    const message = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 250,
      temperature: 0.3,
      messages: [
        {
          role: "user",
          content: prompt
        }
      ]
    });

    if (message.content[0].type === "text") {
      return message.content[0].text;
    }
    
    throw new Error("Unexpected response type");
  } catch (error) {
    console.error("Anthropic API Error:", error);
    return `Based on your AI tool stack, we identified a Health Score of ${results.healthScore}/100 and potential savings of $${results.monthlySavings}/month. Implementing the recommendations provided will help optimize your startup's runway and operational efficiency.`;
  }
}

import { Resend } from "resend";
import { supabase } from "@/lib/supabase";

export async function saveLeadAndSendEmail(
  email: string, 
  company: string, 
  role: string, 
  results: AuditResults
) {
  try {
    const slug = Math.random().toString(36).substring(2, 15);
    
    // Save to Supabase (assuming a 'reports' and 'leads' table exists, ignoring error if not setup)
    await supabase.from("leads").insert([{ email, company, role, slug }]);
    await supabase.from("reports").insert([{ slug, data: results, email }]);

    // Send email via Resend
    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      const resend = new Resend(resendApiKey);
      await resend.emails.send({
        from: "StackSpend AI <audit@stackspend.ai>",
        to: email,
        subject: "Your AI Stack Audit Results",
        html: `
          <h2>Your AI Stack Audit is Ready</h2>
          <p>Hi there,</p>
          <p>We've analyzed your AI tool spend for ${company}.</p>
          <p><strong>Health Score:</strong> ${results.healthScore}/100</p>
          <p><strong>Potential Annual Savings:</strong> $${results.annualSavings}</p>
          <br/>
          <p>View your full report and actionable recommendations here:</p>
          <p><a href="https://stackspend.ai/report/${slug}">https://stackspend.ai/report/${slug}</a></p>
          <br/>
          <p>Best,</p>
          <p>The StackSpend AI Team</p>
        `
      });
    }

    return { success: true, slug };
  } catch (error) {
    console.error("Lead capture error:", error);
    return { success: false, error: "Failed to process lead" };
  }
}
