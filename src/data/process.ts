import type { ProcessStep } from '@/types'

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    subtitle: 'Map your workflows in 1–2 sessions',
    description:
      'I start by learning how your team actually works — not how the org chart says it should. I map workflows, identify bottlenecks, and define exactly what success looks like.',
    deliverable: 'Workflow map + problem statement document',
    duration: '3–5 days',
  },
  {
    number: '02',
    title: 'Architect',
    subtitle: 'Design systems that match your operations',
    description:
      'I design the full technical solution before writing a single line of code. You see and approve the plan before the build starts, and any change in scope is agreed before it is built.',
    deliverable: 'Technical spec + system diagram',
    duration: '3–7 days',
  },
  {
    number: '03',
    title: 'Build',
    subtitle: 'Rapid iteration, working demos weekly',
    description:
      "I build in short cycles and show you working software every week — not a big reveal at the end. You see progress, give feedback, and I adjust, so the final product is something you've already seen take shape.",
    deliverable: 'Working software in weekly increments',
    duration: '2–6 weeks',
  },
  {
    number: '04',
    title: 'Integrate',
    subtitle: 'Connect everything without disruption',
    description:
      'I deploy your new system into your existing tools and workflows carefully — with testing, rollback plans, and minimal disruption to your team during the transition.',
    deliverable: 'Deployed, connected, tested system',
    duration: '3–7 days',
  },
  {
    number: '05',
    title: 'Support',
    subtitle: 'Documentation, training, and ongoing partnership',
    description:
      "I don't disappear after launch. Every project includes documentation, team training, and a support period — and I'm available for ongoing work as your needs evolve.",
    deliverable: 'Docs, training sessions, support plan',
    duration: 'Ongoing',
  },
]
