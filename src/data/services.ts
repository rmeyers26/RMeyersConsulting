import type { Service } from '@/types'

export const services: Service[] = [
  {
    id: 'web-apps',
    icon: '⬡',
    title: 'Web Applications',
    tagline: 'Custom portals built for your team',
    description:
      'Full-stack web apps tailored to your workflows — not generic SaaS that almost fits. I build tools your team actually wants to use.',
    deliverables: ['Custom UI/UX design', 'Authentication & roles', 'Database design', 'Hosting & deployment'],
    bucket: 'build',
  },
  {
    id: 'internal-tools',
    icon: '⬡',
    title: 'Internal Tools & Dashboards',
    tagline: 'Dashboards that replace spreadsheets',
    description:
      'Admin panels, reporting dashboards, and internal apps that give your team real-time visibility — without the complexity of enterprise software.',
    deliverables: ['Data visualization', 'Role-based access', 'CSV/PDF exports', 'Real-time updates'],
    bucket: 'build',
  },
  {
    id: 'databases-forms',
    icon: '⬡',
    title: 'Databases & Forms',
    tagline: 'Clean data structure from day one',
    description:
      'Properly designed databases and smart forms that collect the right data, validate it cleanly, and feed it into the right places automatically.',
    deliverables: ['Schema design', 'Form validation', 'Supabase / PostgreSQL', 'Data migration'],
    bucket: 'data',
  },
  {
    id: 'system-integrations',
    icon: '⬡',
    title: 'System Integrations & APIs',
    tagline: 'Connect your tools seamlessly',
    description:
      'Connect your CRM, project management, communication tools, and data sources so information flows automatically — no more copy-paste between systems.',
    deliverables: ['API design & development', 'Webhook setup', 'Third-party integrations', 'Error handling & retries'],
    bucket: 'data',
  },
  {
    id: 'workflow-automation',
    icon: '⬡',
    title: 'Workflow Automation',
    tagline: 'Turn manual steps into automatic ones',
    description:
      'Identify repetitive manual tasks — data entry, approvals, notifications, file handling — and build reliable automations that run without supervision.',
    deliverables: ['Process mapping', 'Trigger-based workflows', 'Error notifications', 'Audit logs'],
    bucket: 'automate',
  },
  {
    id: 'ai-workflows',
    icon: '⬡',
    title: 'AI Workflows & Assistants',
    tagline: 'Practical AI that fits your operations',
    description:
      'Design and implement AI-powered workflows, copilots, and assistants that reduce repetitive work, improve response speed, and keep humans in control.',
    deliverables: ['LLM workflow design', 'Prompt + eval pipelines', 'RAG knowledge assistants', 'Guardrails & monitoring'],
    bucket: 'automate',
  },
  {
    id: 'rapid-prototyping',
    icon: '⬡',
    title: 'Rapid Prototyping',
    tagline: 'Test ideas before fully committing',
    description:
      'Turn an idea into a working, testable prototype in days — not months. Validate assumptions with real users before investing in a full build.',
    deliverables: ['Working prototype', 'User testing setup', 'Feedback collection', 'Build vs. buy analysis'],
    bucket: 'automate',
  },
  {
    id: 'technical-consulting',
    icon: '⬡',
    title: 'Technical Consulting',
    tagline: 'Expert guidance without the guesswork',
    description:
      'Architecture reviews, technology selection, process audits, and strategic planning — honest technical advice from someone who will also build the solution.',
    deliverables: ['System audit report', 'Tech stack recommendations', 'Implementation roadmap', 'Vendor evaluations'],
    bucket: 'build',
  },
]
