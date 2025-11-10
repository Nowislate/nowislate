export type Case = {
  slug: string
  title: string
  summary: string
  problem: string
  approach: string
  results: string[]
}

export const cases: Case[] = [
  {
    slug: 'fitzgerald',
    title: 'Fitzgerald Auto — After-hours conversion up 38%',
    summary: '24/7 multilingual AI sales coverage; better lead quality and faster hand-offs.',
    problem: 'After-hours inquiries went cold before the BDC could respond.',
    approach: 'Deploy AISA® with a persona tuned to first-time buyers and trade-in seekers.',
    results: ['+38% after-hours conversion', 'Avg. time-to-first-response: 6s', 'Lead completeness up 31%']
  },
  {
    slug: 'ai-director',
    title: 'AI Director — Centralizing automation for dealer groups',
    summary: 'Playbook, KPIs, and implementation roadmap across rooftops.',
    problem: 'Fragmented CRM workflows and inconsistent follow-up.',
    approach: 'Define AI Director charter; automate CRM tasks; introduce QA loops.',
    results: ['BDC cost per lead down 27%', 'Response SLAs under 60s', 'Better compliance reporting']
  }
]
