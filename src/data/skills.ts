import { SkillGroup } from '@/types/portfolio';

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    description:
      'Editorial, responsive interfaces engineered with modern component architecture and fluid motion.',
    accent: 'titanium',
    items: [
      { name: 'React', role: 'Component UI Systems', connectedTo: ['backend', 'ai'] },
      { name: 'Next.js', role: 'SSR, App Router & SEO', connectedTo: ['backend', 'databases'] },
      { name: 'JavaScript', role: 'Core Web Runtime', connectedTo: ['frontend', 'backend'] },
      { name: 'TypeScript', role: 'End-to-End Type Safety', connectedTo: ['backend', 'databases'] },
      { name: 'Tailwind CSS', role: 'Design System Styling', connectedTo: ['frontend'] },
      { name: 'HTML5', role: 'Semantic Document Structure', connectedTo: ['frontend'] },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description:
      'Modular server architectures, typed business logic, and resilient API gateways built for scale.',
    accent: 'champagne',
    items: [
      { name: 'Node.js', role: 'Async Event Runtime', connectedTo: ['databases', 'ai', 'infra'] },
      { name: 'NestJS', role: 'Modular Enterprise APIs', connectedTo: ['databases', 'ai'] },
      { name: 'Express.js', role: 'Lightweight REST Services', connectedTo: ['databases', 'frontend'] },
      { name: 'REST APIs', role: 'Contract & Webhook Design', connectedTo: ['frontend', 'ai'] },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description:
      'Structured relational modeling and flexible document persistence with type-safe data access.',
    accent: 'titanium',
    items: [
      { name: 'MongoDB', role: 'Document & Event Storage', connectedTo: ['backend', 'ai'] },
      { name: 'PostgreSQL', role: 'Relational Integrity', connectedTo: ['backend', 'infra'] },
      { name: 'Prisma', role: 'Type-Safe ORM & Migrations', connectedTo: ['backend', 'frontend'] },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Automation',
    description:
      'Intelligent agents, conversational workflows, and cross-system orchestration solving real bottlenecks.',
    accent: 'champagne',
    items: [
      { name: 'LLM integrations', role: 'Structured Reasoning & Extraction', connectedTo: ['backend', 'databases'] },
      { name: 'AI agents', role: 'Autonomous Task & Voice/Chat Flows', connectedTo: ['backend', 'ai'] },
      { name: 'Workflow automation', role: 'Trigger-Action Business Logic', connectedTo: ['backend', 'infra'] },
      { name: 'Chatbot development', role: 'WhatsApp & Web Conversational UX', connectedTo: ['frontend', 'backend'] },
      { name: 'API orchestration', role: 'Multi-Service Webhook Pipelines', connectedTo: ['backend', 'databases'] },
    ],
  },
  {
    id: 'infra',
    title: 'Tools & Infrastructure',
    description:
      'Reproducible environments, versioned delivery workflows, and dependable cloud deployment.',
    accent: 'titanium',
    items: [
      { name: 'Git', role: 'Source Version Control', connectedTo: ['infra'] },
      { name: 'GitHub', role: 'Collaboration & CI Workflows', connectedTo: ['infra', 'backend'] },
      { name: 'Docker', role: 'Containerized Environments', connectedTo: ['backend', 'databases'] },
      { name: 'AWS', role: 'Cloud Compute & Storage', connectedTo: ['backend', 'databases'] },
      { name: 'Deployment platforms', role: 'Production Edge & App Hosting', connectedTo: ['frontend', 'backend'] },
    ],
  },
];
