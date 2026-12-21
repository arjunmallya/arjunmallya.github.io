import { ProcessStep } from '@/types/portfolio';

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description:
      'Understand the problem, requirements, and business objectives. Audit manual bottlenecks, user journeys, and growth constraints before writing code.',
    output: 'Scope & System Goals',
  },
  {
    number: '02',
    title: 'Architect',
    description:
      'Plan the technical structure, integrations, and system architecture. Define database schemas, API boundaries, AI guardrails, and failure recovery.',
    output: 'Architecture Blueprint',
  },
  {
    number: '03',
    title: 'Engineer',
    description:
      'Build reliable, scalable, and maintainable solutions across frontend interfaces, backend services, databases, and automation pipelines.',
    output: 'Production Codebase',
  },
  {
    number: '04',
    title: 'Optimize',
    description:
      'Test, refine, improve performance, and ensure usability across devices, edge cases, API latencies, and interactive motion states.',
    output: 'Verified Quality & Speed',
  },
  {
    number: '05',
    title: 'Deploy',
    description:
      'Launch, monitor, and continuously improve. Ship containerized or cloud-native builds with clean observability and room to iterate.',
    output: 'Live Digital System',
  },
];
