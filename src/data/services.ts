import { ServiceItem } from '@/types/portfolio';

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-automation-systems',
    number: '01',
    title: 'AI Automation Systems',
    description:
      'End-to-end intelligent workflows that eliminate repetitive manual operations across lead routing, document processing, and customer communication.',
    deliverables: ['Event-Driven Pipelines', 'LLM Reasoning Nodes', 'Automated Reporting'],
    visualType: 'automation',
  },
  {
    id: 'custom-web-apps',
    number: '02',
    title: 'Custom Web Application Development',
    description:
      'Full-stack web software engineered around your exact operational requirements—from high-speed client portals to internal management consoles.',
    deliverables: ['React & Next.js Frontends', 'Role-Based Auth', 'Responsive Interfaces'],
    visualType: 'webapp',
  },
  {
    id: 'saas-engineering',
    number: '03',
    title: 'SaaS Product Engineering',
    description:
      'Turning product concepts into multi-tenant SaaS platforms with clean data isolation, modular APIs, and extensible subscription-ready architecture.',
    deliverables: ['Multi-Tenant Schemas', 'Workspace Architecture', 'Scalable APIs'],
    visualType: 'saas',
  },
  {
    id: 'api-integrations',
    number: '04',
    title: 'API & Third-Party Integrations',
    description:
      'Connecting disparate software ecosystems through reliable REST services, webhook processors, and fault-tolerant synchronization bridges.',
    deliverables: ['WhatsApp Business API', 'Webhook Gateways', 'Service Adapters'],
    visualType: 'api',
  },
  {
    id: 'crm-business-automation',
    number: '05',
    title: 'CRM & Business Automation',
    description:
      'Bespoke CRM pipelines and operational systems aligning technical infrastructure with marketing attribution, lead velocity, and team visibility.',
    deliverables: ['Lead Capture Flows', 'Custom CRM Modules', 'Follow-Up Sequences'],
    visualType: 'crm',
  },
  {
    id: 'ai-chatbots-agents',
    number: '06',
    title: 'AI-Powered Chatbots and Agents',
    description:
      'Context-aware conversational assistants across WhatsApp, web chat, voice, and email that qualify leads, book appointments, and escalate seamlessly.',
    deliverables: ['WhatsApp & Web Bots', 'AI Calling & Email', 'Human Handoff'],
    visualType: 'chatbot',
  },
];
