export interface Service {
  id: string
  icon: string
  title: string
  tagline: string
  description: string
  deliverables: string[]
  bucket: 'build' | 'data' | 'automate'
}

export interface ProcessStep {
  number: string
  title: string
  subtitle: string
  description: string
  deliverable: string
  duration: string
}



export interface WinCard {
  icon: string
  category: string
  headline: string
  stat: string
  statLabel: string
  detail: string
}
