import { expect, test, describe } from 'vitest'
import { runAudit } from './auditEngine'
import { AuditFormValues } from './schema'

describe('Audit Engine Rules', () => {
  test('Rule 1: Recommends ChatGPT Plus for small teams on Team plan', () => {
    const data: AuditFormValues = {
      teamSize: '1-3',
      startupStage: 'seed',
      primaryUseCase: 'software',
      selectedTools: ['chatgpt'],
      chatgpt: { plan: 'team', seats: 2, spend: 60 }
    }
    
    const results = runAudit(data)
    expect(results.recommendations.length).toBe(1)
    expect(results.recommendations[0].id).toBe('chatgpt-downgrade')
    expect(results.monthlySavings).toBe(20) // 2 seats * $10 difference
    expect(results.healthScore).toBe(90)
  })

  test('Rule 2: Recommends Cursor Pro for 1 seat on Business plan', () => {
    const data: AuditFormValues = {
      teamSize: '1-3',
      startupStage: 'seed',
      primaryUseCase: 'software',
      selectedTools: ['cursor'],
      cursor: { plan: 'team', seats: 1, spend: 40 }
    }
    
    const results = runAudit(data)
    expect(results.recommendations.length).toBe(1)
    expect(results.recommendations[0].id).toBe('cursor-downgrade')
    expect(results.monthlySavings).toBe(20)
  })

  test('Rule 3: Identifies duplicate code assistants', () => {
    const data: AuditFormValues = {
      teamSize: '4-10',
      startupStage: 'seriesA',
      primaryUseCase: 'software',
      selectedTools: ['cursor', 'copilot'],
      cursor: { plan: 'pro', seats: 5, spend: 100 },
      copilot: { plan: 'pro', seats: 5, spend: 50 }
    }
    
    const results = runAudit(data)
    expect(results.recommendations.some(r => r.id === 'duplicate-code-assistants')).toBe(true)
    expect(results.monthlySavings).toBe(50) // Cancels copilot completely
  })

  test('Rule 5: Consultation for high spend', () => {
    const data: AuditFormValues = {
      teamSize: '50+',
      startupStage: 'seriesA',
      primaryUseCase: 'software',
      selectedTools: ['chatgpt'],
      chatgpt: { plan: 'enterprise', seats: 50, spend: 1500 }
    }
    
    const results = runAudit(data)
    expect(results.needsConsultation).toBe(true)
    expect(results.recommendations.some(r => r.id === 'credex-consultation')).toBe(true)
  })

  test('Optimized stack returns isOptimized', () => {
    const data: AuditFormValues = {
      teamSize: '1-3',
      startupStage: 'seed',
      primaryUseCase: 'software',
      selectedTools: ['cursor'],
      cursor: { plan: 'pro', seats: 2, spend: 40 }
    }
    
    const results = runAudit(data)
    expect(results.isOptimized).toBe(true)
    expect(results.monthlySavings).toBe(0)
    expect(results.healthScore).toBe(100)
  })
})
