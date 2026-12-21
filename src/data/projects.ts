import { Project } from '@/types/portfolio';

export const PROJECTS: Project[] = [
  {
    slug: 'wamsend',
    name: 'Wamsend',
    tagline: 'WhatsApp Business Automation SaaS',
    category: 'AI Automation',
    accentColor: 'titanium',
    shortOverview:
      'A multi-tenant WhatsApp Business API SaaS platform enabling businesses to automate customer conversations, broadcast structured template campaigns, and orchestrate lead qualification workflows.',
    problemSolved:
      'Businesses relying on manual WhatsApp follow-ups struggle with fragmented customer threads, missed inquiries, and inconsistent lead qualification across sales and support teams.',
    contribution:
      'Architected the full-stack SaaS application, designed the visual automation flow engine, integrated official WhatsApp Cloud API webhooks, and built role-based workspaces with campaign scheduling and CRM synchronization.',
    techStack: [
      'Next.js',
      'TypeScript',
      'Node.js',
      'NestJS',
      'PostgreSQL',
      'Prisma',
      'WhatsApp Business API',
      'LLM Integrations',
    ],
    keyFeatures: [
      {
        title: 'Webhook Event & Conversation Router',
        description:
          'Processes inbound WhatsApp messages in real time, routing threads between automated AI agents and human team inboxes without dropping message state.',
      },
      {
        title: 'Visual Workflow & Chatbot Builder',
        description:
          'Configurable trigger-and-action sequences combining conditional branching, LLM intent classification, and automated follow-up scheduling.',
      },
      {
        title: 'Template Campaign Orchestration',
        description:
          'Structured audience segmentation, variable mapping, and queued delivery controls designed around official Meta messaging guidelines.',
      },
      {
        title: 'CRM & Lead Sync Engine',
        description:
          'Captures structured lead attributes directly from chat interactions and pushes qualified records to external CRMs via REST webhooks.',
      },
    ],
    architectureSummary:
      'Event-driven backend architecture separating webhook ingestion from asynchronous job processing, backed by PostgreSQL + Prisma for multi-tenant isolation and auditability.',
    architectureNodes: [
      {
        id: 'wa-cloud',
        label: 'WhatsApp Cloud API',
        role: 'Inbound / outbound messaging webhooks',
        layer: 'external',
      },
      {
        id: 'nestjs-gw',
        label: 'NestJS API & Webhook Gateway',
        role: 'Signature verification, tenant routing, REST API',
        layer: 'orchestration',
      },
      {
        id: 'llm-router',
        label: 'AI Agent & Workflow Engine',
        role: 'Intent parsing, context retrieval, node execution',
        layer: 'orchestration',
      },
      {
        id: 'pg-prisma',
        label: 'PostgreSQL + Prisma',
        role: 'Tenants, contacts, templates, conversation logs',
        layer: 'data',
      },
      {
        id: 'nextjs-ui',
        label: 'Next.js Workspace Console',
        role: 'Team inbox, flow editor, campaign builder',
        layer: 'client',
      },
    ],
    mockupTabs: [
      {
        id: 'flow',
        label: 'Automation Flow',
        caption: 'Visual WhatsApp automation sequence with AI intent branching and CRM webhook sync.',
        variant: 'wamsend-flow',
      },
      {
        id: 'campaigns',
        label: 'Campaign Console',
        caption: 'Multi-tenant broadcast scheduling and template variable mapping workspace.',
        variant: 'wamsend-campaigns',
      },
    ],
  },
  {
    slug: 'clinicq',
    name: 'ClinicQ',
    tagline: 'Clinic Queue & Appointment Management Platform',
    category: 'Full Stack Development',
    accentColor: 'champagne',
    shortOverview:
      'A full-stack healthcare operations platform streamlining outpatient queue management, appointment scheduling, doctor availability, and front-desk coordination.',
    problemSolved:
      'Walk-in clinics and outpatient departments frequently face congested waiting rooms, manual token tracking errors, and poor visibility into live consultation progress.',
    contribution:
      'Engineered the end-to-end web application including patient booking flows, live token queue state transitions, role-based staff and doctor consoles, and database schema design.',
    techStack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Prisma',
      'REST APIs',
    ],
    keyFeatures: [
      {
        title: 'Live Queue Token State Machine',
        description:
          'Deterministic queue transitions (Checked-In, Waiting, In Consultation, Completed, Skipped) synchronized across reception and doctor views.',
      },
      {
        title: 'Role-Based Clinic Consoles',
        description:
          'Dedicated interfaces for receptionists, doctors, and clinic administrators with scoped permissions and clean session authentication.',
      },
      {
        title: 'Appointment & Walk-In Unification',
        description:
          'Merges pre-booked time slots with walk-in registrations into a unified priority-aware daily schedule.',
      },
      {
        title: 'Automated Patient Notifications',
        description:
          'Hooks for triggering timely queue-position updates and appointment confirmations via messaging APIs.',
      },
    ],
    architectureSummary:
      'Modular REST architecture with strict validation, transactional queue updates in PostgreSQL via Prisma, and responsive React interfaces tailored for clinic tablets and desktops.',
    architectureNodes: [
      {
        id: 'patient-portal',
        label: 'Patient Booking & Status View',
        role: 'Slot selection & live token tracker',
        layer: 'client',
      },
      {
        id: 'clinic-console',
        label: 'Reception & Doctor Console',
        role: 'Check-in, triage, queue progression',
        layer: 'client',
      },
      {
        id: 'express-api',
        label: 'Express.js REST Core',
        role: 'Auth middleware, queue rules, scheduling engine',
        layer: 'orchestration',
      },
      {
        id: 'clinic-db',
        label: 'PostgreSQL + Prisma',
        role: 'Clinics, doctors, appointments, token ledger',
        layer: 'data',
      },
    ],
    mockupTabs: [
      {
        id: 'queue',
        label: 'Live Queue Board',
        caption: 'Unified walk-in & scheduled token progression interface for clinic operations.',
        variant: 'clinicq-queue',
      },
      {
        id: 'console',
        label: 'Doctor Console',
        caption: 'Streamlined consultation view for calling next patients and managing slot status.',
        variant: 'clinicq-console',
      },
    ],
  },
  {
    slug: 'ai-crm-automation-suite',
    name: 'AI Lead & CRM Automation Suite',
    tagline: 'Intelligent Workflow Orchestration, Calling & Email Agents',
    category: 'AI Automation',
    accentColor: 'titanium',
    shortOverview:
      'A custom business automation architecture connecting AI calling agents, intelligent email responders, chatbot qualification, and CRM pipelines into a cohesive lead-lifecycle engine.',
    problemSolved:
      'Growing service businesses lose qualified leads when inbound inquiries across forms, email, and voice channels sit disconnected from CRM stages and follow-up workflows.',
    contribution:
      'Designed and implemented the end-to-end automation pipelines, LLM prompt and tool-calling layers, API orchestration connectors, and custom CRM synchronization dashboards.',
    techStack: [
      'TypeScript',
      'Node.js',
      'NestJS',
      'LLM Integrations',
      'AI Agents',
      'MongoDB',
      'REST APIs',
      'Docker',
    ],
    keyFeatures: [
      {
        title: 'AI Voice & Chat Qualification Agents',
        description:
          'Structured conversational agents that gather project requirements, answer business FAQs, and log structured summaries directly into CRM records.',
      },
      {
        title: 'AI Email Triage & Draft Automation',
        description:
          'Classifies inbound messages by intent and urgency, enriches contact context, and triggers tailored responses or human-review drafts.',
      },
      {
        title: 'Cross-Platform API Orchestration',
        description:
          'Reliable webhook pipelines linking web forms, calendars, messaging channels, and third-party CRMs with idempotent retry handling.',
      },
      {
        title: 'Unified Lead Pipeline Visibility',
        description:
          'Centralized operational view tracking every automated touchpoint, conversation transcript, and qualification status.',
      },
    ],
    architectureSummary:
      'Orchestration layer built on Node.js/NestJS coordinating LLM tool calls, external telephony/email providers, and MongoDB document stores for flexible conversation schemas.',
    architectureNodes: [
      {
        id: 'channels',
        label: 'Voice, Email & Web Chat',
        role: 'Omnichannel inbound capture',
        layer: 'external',
      },
      {
        id: 'agent-orch',
        label: 'AI Agent & Tool Router',
        role: 'LLM reasoning, structured extraction, guardrails',
        layer: 'orchestration',
      },
      {
        id: 'crm-sync',
        label: 'CRM & Calendar Connectors',
        role: 'Bi-directional REST API integration',
        layer: 'external',
      },
      {
        id: 'mongo-store',
        label: 'MongoDB Execution Store',
        role: 'Transcripts, lead profiles, workflow audit trail',
        layer: 'data',
      },
    ],
    mockupTabs: [
      {
        id: 'pipeline',
        label: 'Orchestration Pipeline',
        caption: 'Automated omnichannel lead intake routing through AI qualification into CRM stages.',
        variant: 'crm-pipeline',
      },
      {
        id: 'agent',
        label: 'Agent Telemetry',
        caption: 'Structured extraction log showing voice/email agent context and CRM field mapping.',
        variant: 'crm-agent',
      },
    ],
  },
  {
    slug: 'business-operations-platform',
    name: 'Custom Business Web & Admin Suite',
    tagline: 'Full Stack CRM, Auth & Operational Dashboard Architecture',
    category: 'Full Stack Development',
    accentColor: 'champagne',
    shortOverview:
      'Tailored full-stack web applications and administrative control panels engineered for businesses needing bespoke customer portals, authentication systems, and operational reporting.',
    problemSolved:
      'Off-the-shelf templates and rigid no-code tools often break down when companies need custom business logic, granular permissions, and cohesive brand-aligned web experiences.',
    contribution:
      'Built responsive frontend architectures, secure authentication and authorization layers, modular REST APIs, relational data models, and cloud deployment workflows.',
    techStack: [
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'PostgreSQL',
      'Prisma',
      'AWS',
    ],
    keyFeatures: [
      {
        title: 'Custom Authentication & RBAC',
        description:
          'Hardened session and token flows with role-scoped access control for internal teams, partners, and end clients.',
      },
      {
        title: 'Operational & CRM Dashboards',
        description:
          'Clean data-dense interfaces for managing records, approvals, service requests, and business workflows without UI clutter.',
      },
      {
        title: 'Third-Party API Integrations',
        description:
          'Seamless bridges to payment gateways, communication providers, analytics pipelines, and internal business systems.',
      },
      {
        title: 'SEO-Ready Web Presence',
        description:
          'Fast, accessible, conversion-focused public web layers integrated directly with backend lead capture and operational tools.',
      },
    ],
    architectureSummary:
      'Clean layered architecture separating React/Next.js presentation, typed REST service contracts, Prisma ORM persistence, and containerized cloud deployments.',
    architectureNodes: [
      {
        id: 'web-client',
        label: 'React / Next.js Frontend',
        role: 'Public web experience & admin portal',
        layer: 'client',
      },
      {
        id: 'auth-layer',
        label: 'Auth & RBAC Middleware',
        role: 'Session validation, permissions, rate limiting',
        layer: 'orchestration',
      },
      {
        id: 'rest-services',
        label: 'Node.js REST Services',
        role: 'Business logic & external API adapters',
        layer: 'orchestration',
      },
      {
        id: 'pg-core',
        label: 'PostgreSQL + AWS Infra',
        role: 'Relational data integrity & cloud hosting',
        layer: 'data',
      },
    ],
    mockupTabs: [
      {
        id: 'dashboard',
        label: 'Operations Console',
        caption: 'Bespoke admin workspace uniting client records, workflow states, and API sync.',
        variant: 'ops-dashboard',
      },
      {
        id: 'auth',
        label: 'Access & API Layer',
        caption: 'Role-based permission matrix and connected third-party integration health monitor.',
        variant: 'ops-auth',
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
