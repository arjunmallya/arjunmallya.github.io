import { ProjectMockupTab } from '@/types/portfolio';
import {
  Bot,
  CalendarClock,
  CheckCircle2,
  GitBranch,
  KeyRound,
  Layers,
  Mail,
  MessageSquare,
  PhoneCall,
  Send,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Webhook,
} from 'lucide-react';

interface ProjectMockupProps {
  variant: ProjectMockupTab['variant'];
  compact?: boolean;
}

function BrowserChrome({
  url,
  badge,
  children,
}: {
  url: string;
  badge: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-w-0 overflow-hidden rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] shadow-sm">
      {/* Top browser bar */}
      <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#EFF6FF] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
        </div>
        <div className="hidden min-w-0 items-center gap-2 rounded-md border border-[#DBEAFE] bg-white px-3 py-1 font-mono text-[11px] text-[#475569] sm:flex">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
          <span className="truncate">{url}</span>
        </div>
        <span className="shrink-0 rounded-md border border-[#BFDBFE] bg-white px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#1D4ED8]">
          {badge}
        </span>
      </div>
      <div className="p-3.5 sm:p-5">{children}</div>
    </div>
  );
}

export function ProjectMockup({ variant, compact = false }: ProjectMockupProps) {
  switch (variant) {
    case 'wamsend-flow':
      return (
        <BrowserChrome url="app.wamsend.io/flows/lead-qualification" badge="WhatsApp SaaS">
          <div className="grid min-w-0 gap-4 lg:grid-cols-[1.25fr_0.9fr]">
            {/* Node flow canvas */}
            <div className="min-w-0 space-y-3 rounded-xl border border-[#E2E8F0] bg-white p-3.5 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
                <span className="font-mono font-semibold uppercase tracking-wider text-[#2563EB]">
                  Flow Engine · Active Trigger
                </span>
                <span className="flex items-center gap-1.5 text-[11px] font-medium text-[#1D4ED8]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                  Webhook Ready
                </span>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center gap-3 rounded-lg border border-[#BFDBFE] bg-[#EFF6FF]/60 p-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#2563EB]/10 text-[#2563EB]">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#0F172A]">
                      Inbound WhatsApp Trigger
                    </p>
                    <p className="truncate font-mono text-[11px] text-[#475569]">
                      Meta Cloud Webhook → Verify &amp; Parse Context
                    </p>
                  </div>
                </div>

                <div className="ml-4 h-3 w-px bg-[#CBD5E1]" />

                <div className="flex items-center gap-3 rounded-lg border border-[#BAE6FD] bg-[#F0F9FF]/70 p-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#0284C7]/10 text-[#0284C7]">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#0F172A]">
                      AI Intent &amp; Qualification Node
                    </p>
                    <p className="truncate font-mono text-[11px] text-[#475569]">
                      Extract service need, timeline &amp; route branch
                    </p>
                  </div>
                </div>

                <div className="ml-4 h-3 w-px bg-[#CBD5E1]" />

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div className="min-w-0 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-2.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#0F172A]">
                      <Send className="h-3.5 w-3.5 text-[#2563EB]" />
                      Template Reply
                    </div>
                    <p className="mt-1 font-mono text-[10px] text-[#475569]">
                      Interactive quick-reply buttons
                    </p>
                  </div>
                  <div className="min-w-0 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-2.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#0F172A]">
                      <Webhook className="h-3.5 w-3.5 text-[#0284C7]" />
                      CRM Webhook Sync
                    </div>
                    <p className="mt-1 font-mono text-[10px] text-[#475569]">
                      Push structured lead payload
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile WhatsApp preview */}
            {!compact && (
              <div className="flex min-w-0 flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-3.5">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2563EB] text-[11px] font-bold text-white">
                      W
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#0F172A]">Wamsend Concierge</p>
                      <p className="text-[10px] font-medium text-[#2563EB]">Official Business API</p>
                    </div>
                  </div>
                </div>
                <div className="my-3 space-y-2 text-[11px]">
                  <div className="max-w-[88%] rounded-lg rounded-tl-none border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-[#475569]">
                    Hi! Looking to automate appointment reminders for our clinic.
                  </div>
                  <div className="ml-auto max-w-[90%] rounded-lg rounded-tr-none border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-2 text-[#0F172A]">
                    Happy to help. Are you connecting an existing calendar or need a custom booking flow?
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="rounded-md border border-[#BFDBFE] bg-[#EFF6FF] px-2 py-1 text-[10px] font-medium text-[#1D4ED8]">
                      Existing System
                    </span>
                    <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1 text-[10px] text-[#334155]">
                      Custom Workflow
                    </span>
                  </div>
                </div>
                <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 font-mono text-[10px] text-[#475569]">
                  State: Qualified → Synced to CRM
                </div>
              </div>
            )}
          </div>
        </BrowserChrome>
      );

    case 'wamsend-campaigns':
      return (
        <BrowserChrome url="app.wamsend.io/campaigns/scheduler" badge="Campaign Engine">
          <div className="space-y-3 rounded-xl border border-[#E2E8F0] bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
              <div>
                <p className="text-xs font-semibold text-[#0F172A]">
                  Approved Template Broadcast Queue
                </p>
                <p className="font-mono text-[11px] text-[#475569]">
                  Multi-tenant rate-controlled dispatcher
                </p>
              </div>
              <span className="rounded-md border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-1 font-mono text-[10px] font-medium text-[#1D4ED8]">
                Meta Template API v20
              </span>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {[
                { name: 'Lead Follow-Up Sequence', status: 'Queued', tag: 'Automation' },
                { name: 'Booking Confirmation', status: 'Triggered', tag: 'Webhook' },
                { name: 'Onboarding Guide', status: 'Template Ready', tag: 'Interactive' },
              ].map((row) => (
                <div
                  key={row.name}
                  className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3"
                >
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2563EB]">
                    {row.tag}
                  </span>
                  <p className="mt-1 text-xs font-semibold text-[#0F172A]">{row.name}</p>
                  <p className="mt-2 font-mono text-[10px] text-[#475569]">Status: {row.status}</p>
                </div>
              ))}
            </div>
          </div>
        </BrowserChrome>
      );

    case 'clinicq-queue':
      return (
        <BrowserChrome url="clinicq.app/desk/live-queue" badge="Healthcare SaaS">
          <div className="grid min-w-0 gap-4 lg:grid-cols-[1.2fr_0.9fr]">
            <div className="min-w-0 space-y-3 rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
                  Outpatient Queue Ledger
                </span>
                <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[10px] text-[#475569]">
                  Room 02 · General Medicine
                </span>
              </div>
              <div className="space-y-2">
                {[
                  { token: 'CQ-104', type: 'Appointment', state: 'In Consultation', active: true },
                  { token: 'CQ-105', type: 'Walk-In', state: 'Next Up', active: false },
                  { token: 'CQ-106', type: 'Appointment', state: 'Checked In', active: false },
                ].map((item) => (
                  <div
                    key={item.token}
                    className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2.5 ${
                      item.active
                        ? 'border-[#BFDBFE] bg-[#EFF6FF]'
                        : 'border-[#E2E8F0] bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#0F172A]">
                        {item.token}
                      </span>
                      <span className="text-[11px] text-[#475569]">{item.type}</span>
                    </div>
                    <span
                      className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[10px] font-medium whitespace-nowrap ${
                        item.active
                          ? 'bg-[#2563EB] text-white'
                          : 'bg-white border border-[#E2E8F0] text-[#475569]'
                      }`}
                    >
                      {item.state}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {!compact && (
              <div className="flex min-w-0 flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
                    <CalendarClock className="h-4 w-4 text-[#2563EB]" />
                    Unified Slot Engine
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#475569]">
                    Synchronizes online appointment slots with live front-desk check-ins and room transitions.
                  </p>
                </div>
                <div className="mt-4 space-y-2 border-t border-[#E2E8F0] pt-3 font-mono text-[10px] text-[#475569]">
                  <div className="flex items-center justify-between">
                    <span>RBAC Role</span>
                    <span className="font-semibold text-[#2563EB]">Reception / Doctor</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Persistence</span>
                    <span className="font-semibold text-[#0F172A]">PostgreSQL + Prisma</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </BrowserChrome>
      );

    case 'clinicq-console':
      return (
        <BrowserChrome url="clinicq.app/doctor/console" badge="Doctor Workspace">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2563EB]">
                Active Consultation
              </p>
              <p className="mt-2 text-sm font-semibold text-[#0F172A]">Token #CQ-104</p>
              <p className="mt-1 text-xs text-[#475569]">
                Visit notes, follow-up scheduling, and one-click queue advancement.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-md bg-[#2563EB] px-2.5 py-1 font-mono text-[10px] font-medium text-white">
                  Complete &amp; Call Next
                </span>
                <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono text-[10px] text-[#475569]">
                  Hold Token
                </span>
              </div>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                Notification Hooks
              </p>
              <div className="mt-3 space-y-2 text-[11px] text-[#0F172A]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                  Booking confirmation dispatched
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                  Queue turn-approaching alert queued
                </div>
              </div>
            </div>
          </div>
        </BrowserChrome>
      );

    case 'crm-pipeline':
      return (
        <BrowserChrome url="orchestrator.internal/pipelines/crm-ai" badge="AI Orchestration">
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              {
                icon: PhoneCall,
                title: 'AI Voice Agent',
                detail: 'Inbound qualification & structured call summary',
                color: 'text-[#2563EB]',
              },
              {
                icon: Mail,
                title: 'AI Email Triage',
                detail: 'Intent classification & context-aware drafting',
                color: 'text-[#0284C7]',
              },
              {
                icon: GitBranch,
                title: 'CRM Pipeline Sync',
                detail: 'Automated stage updates & owner assignment',
                color: 'text-[#2563EB]',
              },
            ].map((node) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.title}
                  className="rounded-xl border border-[#E2E8F0] bg-white p-3.5"
                >
                  <Icon className={`h-4 w-4 ${node.color}`} />
                  <p className="mt-2.5 text-xs font-semibold text-[#0F172A]">{node.title}</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#475569]">{node.detail}</p>
                </div>
              );
            })}
          </div>
        </BrowserChrome>
      );

    case 'crm-agent':
      return (
        <BrowserChrome url="orchestrator.internal/agents/telemetry" badge="Agent Execution">
          <div className="space-y-2.5 rounded-xl border border-[#E2E8F0] bg-white p-4 font-mono text-[11px]">
            <div className="flex items-center gap-2 font-semibold text-[#2563EB]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Agent Tool Execution Trace</span>
            </div>
            <div className="space-y-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-[#475569]">
              <div>1. inbound_inquiry.received → source: web_form | channel: voice</div>
              <div className="font-medium text-[#2563EB]">
                2. llm.extract_requirements → structured JSON validated
              </div>
              <div className="font-medium text-[#0284C7]">
                3. crm_connector.upsert_lead → stage: Qualified | owner_notified: true
              </div>
            </div>
          </div>
        </BrowserChrome>
      );

    case 'ops-dashboard':
      return (
        <BrowserChrome url="portal.enterprise.app/operations" badge="Full Stack Platform">
          <div className="grid min-w-0 gap-3 sm:grid-cols-[1.15fr_0.85fr]">
            <div className="min-w-0 rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2.5">
                <span className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
                  <Layers className="h-4 w-4 shrink-0 text-[#2563EB]" />
                  Client &amp; Operations Module
                </span>
                <span className="font-mono text-[10px] text-[#64748B]">REST + Prisma</span>
              </div>
              <div className="mt-3 space-y-2">
                {['Client Onboarding Flow', 'Service Approval Ledger', 'API Integration Bridge'].map(
                  (row, idx) => (
                    <div
                      key={row}
                      className="flex items-center justify-between gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-[11px]"
                    >
                      <span className="font-medium text-[#0F172A]">{row}</span>
                      <span className="shrink-0 font-mono text-[10px] font-medium text-[#2563EB]">
                        Module 0{idx + 1}
                      </span>
                    </div>
                  ),
                )}
              </div>
            </div>
            {!compact && (
              <div className="flex min-w-0 flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
                  <ShieldCheck className="h-4 w-4 text-[#2563EB]" />
                  RBAC &amp; Audit Ready
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-[#475569]">
                  Typed server boundaries, structured permission guards, and clean administrative controls.
                </p>
                <div className="mt-3 flex items-center gap-2 font-mono text-[10px] font-medium text-[#1D4ED8]">
                  <UserCheck className="h-3.5 w-3.5" />
                  Admin · Staff · Client Scopes
                </div>
              </div>
            )}
          </div>
        </BrowserChrome>
      );

    case 'ops-auth':
      return (
        <BrowserChrome url="portal.enterprise.app/security/access" badge="Auth & API Layer">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
                <KeyRound className="h-4 w-4 text-[#2563EB]" />
                Session &amp; Permission Guard
              </div>
              <p className="mt-2 text-[11px] text-[#475569]">
                JWT / HTTP-only cookie authentication with role middleware and route protection.
              </p>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
                <Webhook className="h-4 w-4 text-[#0284C7]" />
                Connected REST Adapters
              </div>
              <p className="mt-2 text-[11px] text-[#475569]">
                Centralized external API adapters with schema validation and structured error states.
              </p>
            </div>
          </div>
        </BrowserChrome>
      );
  }
}
