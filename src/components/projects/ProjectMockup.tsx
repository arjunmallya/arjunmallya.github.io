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
    <div className="relative min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#090B10] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
      {/* Top browser bar */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#0E1118] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <div className="hidden sm:flex items-center gap-2 rounded-md border border-white/5 bg-black/40 px-3 py-1 font-mono text-[11px] text-bone-400">
          <span className="h-1.5 w-1.5 rounded-full bg-titanium-400" />
          <span>{url}</span>
        </div>
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-bone-200">
          {badge}
        </span>
      </div>
      <div className="relative bg-grid-subtle bg-[length:24px_24px] p-4 sm:p-6">
        {children}
      </div>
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
            <div className="min-w-0 space-y-3 rounded-xl border border-white/10 bg-black/45 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-bone-400">
                <span className="font-mono uppercase tracking-wider text-titanium-300">
                  Flow Engine · Active Trigger
                </span>
                <span className="flex items-center gap-1.5 text-[11px] text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Webhook Ready
                </span>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center gap-3 rounded-lg border border-titanium-400/30 bg-titanium-400/10 p-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-titanium-400/20 text-titanium-300">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-bone-50">
                      Inbound WhatsApp Trigger
                    </p>
                    <p className="truncate font-mono text-[11px] text-bone-400">
                      Meta Cloud Webhook → Verify &amp; Parse Context
                    </p>
                  </div>
                </div>

                <div className="ml-4 h-4 w-px bg-gradient-to-b from-titanium-400/50 to-champagne-400/50" />

                <div className="flex items-center gap-3 rounded-lg border border-champagne-400/30 bg-champagne-400/10 p-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-champagne-400/20 text-champagne-300">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-bone-50">
                      AI Intent &amp; Qualification Node
                    </p>
                    <p className="truncate font-mono text-[11px] text-bone-400">
                      Extract service need, timeline &amp; route branch
                    </p>
                  </div>
                </div>

                <div className="ml-4 h-4 w-px bg-gradient-to-b from-champagne-400/50 to-white/20" />

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div className="min-w-0 rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-bone-100">
                      <Send className="h-3.5 w-3.5 text-titanium-300" />
                      Template Reply
                    </div>
                    <p className="mt-1 font-mono text-[10px] text-bone-400">
                      Interactive quick-reply buttons
                    </p>
                  </div>
                  <div className="min-w-0 rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-bone-100">
                      <Webhook className="h-3.5 w-3.5 text-champagne-300" />
                      CRM Webhook Sync
                    </div>
                    <p className="mt-1 font-mono text-[10px] text-bone-400">
                      Push structured lead payload
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile WhatsApp preview */}
            {!compact && (
              <div className="flex min-w-0 flex-col justify-between rounded-xl border border-white/10 bg-[#0B0E14] p-3.5">
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-titanium-400/20 text-[11px] font-bold text-titanium-300">
                      W
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-bone-50">Wamsend Concierge</p>
                      <p className="text-[10px] text-emerald-400">Official Business API</p>
                    </div>
                  </div>
                </div>
                <div className="my-3 space-y-2 text-[11px]">
                  <div className="max-w-[85%] rounded-lg rounded-tl-none bg-white/[0.06] px-3 py-2 text-bone-200">
                    Hi! Looking to automate appointment reminders for our clinic.
                  </div>
                  <div className="ml-auto max-w-[88%] rounded-lg rounded-tr-none border border-titanium-400/25 bg-titanium-400/15 px-3 py-2 text-bone-50">
                    Happy to help. Are you connecting an existing calendar or need a custom booking flow?
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="rounded-md border border-titanium-400/30 bg-titanium-400/10 px-2 py-1 text-[10px] text-titanium-300">
                      Existing System
                    </span>
                    <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[10px] text-bone-200">
                      Custom Workflow
                    </span>
                  </div>
                </div>
                <div className="rounded-md border border-white/10 bg-black/40 px-2.5 py-1.5 font-mono text-[10px] text-bone-400">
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
          <div className="space-y-3 rounded-xl border border-white/10 bg-black/45 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <p className="text-xs font-semibold text-bone-50">
                  Approved Template Broadcast Queue
                </p>
                <p className="font-mono text-[11px] text-bone-400">
                  Multi-tenant rate-controlled dispatcher
                </p>
              </div>
              <span className="rounded-md border border-titanium-400/30 bg-titanium-400/10 px-2.5 py-1 font-mono text-[10px] text-titanium-300">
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
                  className="rounded-lg border border-white/10 bg-white/[0.03] p-3"
                >
                  <span className="font-mono text-[10px] uppercase tracking-wider text-champagne-300">
                    {row.tag}
                  </span>
                  <p className="mt-1 text-xs font-medium text-bone-50">{row.name}</p>
                  <p className="mt-2 font-mono text-[10px] text-bone-400">Status: {row.status}</p>
                </div>
              ))}
            </div>
          </div>
        </BrowserChrome>
      );

    case 'clinicq-queue':
      return (
        <BrowserChrome url="clinicq.app/desk/live-queue" badge="Healthcare SaaS">
          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.9fr]">
            <div className="space-y-3 rounded-xl border border-white/10 bg-black/45 p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-champagne-300">
                  Outpatient Queue Ledger
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-bone-200">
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
                    className={`flex items-center justify-between rounded-lg border px-3 py-2.5 ${
                      item.active
                        ? 'border-champagne-400/40 bg-champagne-400/10'
                        : 'border-white/10 bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-bone-50">
                        {item.token}
                      </span>
                      <span className="text-[11px] text-bone-400">{item.type}</span>
                    </div>
                    <span
                      className={`rounded-md px-2 py-0.5 font-mono text-[10px] ${
                        item.active
                          ? 'bg-champagne-400/20 text-champagne-300'
                          : 'bg-white/[0.05] text-bone-200'
                      }`}
                    >
                      {item.state}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {!compact && (
              <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0B0E14] p-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-bone-50">
                    <CalendarClock className="h-4 w-4 text-champagne-300" />
                    Unified Slot Engine
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-bone-400">
                    Synchronizes online appointment slots with live front-desk check-ins and room transitions.
                  </p>
                </div>
                <div className="mt-4 space-y-2 border-t border-white/10 pt-3 font-mono text-[10px] text-bone-300">
                  <div className="flex items-center justify-between">
                    <span>RBAC Role</span>
                    <span className="text-champagne-300">Reception / Doctor</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Persistence</span>
                    <span className="text-bone-100">PostgreSQL + Prisma</span>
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
            <div className="rounded-xl border border-white/10 bg-black/45 p-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-champagne-300">
                Active Consultation
              </p>
              <p className="mt-2 text-sm font-semibold text-bone-50">Token #CQ-104</p>
              <p className="mt-1 text-xs text-bone-400">
                Visit notes, follow-up scheduling, and one-click queue advancement.
              </p>
              <div className="mt-4 flex gap-2">
                <span className="rounded-md bg-champagne-400/20 px-2.5 py-1 font-mono text-[10px] text-champagne-300">
                  Complete &amp; Call Next
                </span>
                <span className="rounded-md border border-white/10 px-2.5 py-1 font-mono text-[10px] text-bone-300">
                  Hold Token
                </span>
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/45 p-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-bone-400">
                Notification Hooks
              </p>
              <div className="mt-3 space-y-2 text-[11px] text-bone-200">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  Booking confirmation dispatched
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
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
                accent: 'text-titanium-300 border-titanium-400/30 bg-titanium-400/10',
              },
              {
                icon: Mail,
                title: 'AI Email Triage',
                detail: 'Intent classification & context-aware drafting',
                accent: 'text-champagne-300 border-champagne-400/30 bg-champagne-400/10',
              },
              {
                icon: GitBranch,
                title: 'CRM Pipeline Sync',
                detail: 'Automated stage updates & owner assignment',
                accent: 'text-bone-100 border-white/15 bg-white/[0.04]',
              },
            ].map((node) => {
              const Icon = node.icon;
              return (
                <div key={node.title} className={`rounded-xl border p-3.5 ${node.accent}`}>
                  <Icon className="h-4 w-4" />
                  <p className="mt-2.5 text-xs font-semibold text-bone-50">{node.title}</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-bone-400">{node.detail}</p>
                </div>
              );
            })}
          </div>
        </BrowserChrome>
      );

    case 'crm-agent':
      return (
        <BrowserChrome url="orchestrator.internal/agents/telemetry" badge="Agent Execution">
          <div className="space-y-2.5 rounded-xl border border-white/10 bg-black/50 p-4 font-mono text-[11px]">
            <div className="flex items-center gap-2 text-titanium-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Agent Tool Execution Trace</span>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.02] p-3 text-bone-300">
              <div>1. inbound_inquiry.received → source: web_form | channel: voice</div>
              <div className="mt-1 text-titanium-300">
                2. llm.extract_requirements → structured JSON validated
              </div>
              <div className="mt-1 text-champagne-300">
                3. crm_connector.upsert_lead → stage: Qualified | owner_notified: true
              </div>
            </div>
          </div>
        </BrowserChrome>
      );

    case 'ops-dashboard':
      return (
        <BrowserChrome url="portal.enterprise.app/operations" badge="Full Stack Platform">
          <div className="grid gap-3 sm:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-xl border border-white/10 bg-black/45 p-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span className="flex items-center gap-2 text-xs font-semibold text-bone-50">
                  <Layers className="h-4 w-4 text-champagne-300" />
                  Client &amp; Operations Module
                </span>
                <span className="font-mono text-[10px] text-bone-400">REST + Prisma</span>
              </div>
              <div className="mt-3 space-y-2">
                {['Client Onboarding Flow', 'Service Approval Ledger', 'API Integration Bridge'].map(
                  (row, idx) => (
                    <div
                      key={row}
                      className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2 text-[11px]"
                    >
                      <span className="text-bone-100">{row}</span>
                      <span className="font-mono text-[10px] text-titanium-300">
                        Module 0{idx + 1}
                      </span>
                    </div>
                  ),
                )}
              </div>
            </div>
            {!compact && (
              <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0B0E14] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-bone-50">
                  <ShieldCheck className="h-4 w-4 text-titanium-300" />
                  RBAC &amp; Audit Ready
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-bone-400">
                  Typed server boundaries, structured permission guards, and clean administrative controls.
                </p>
                <div className="mt-3 flex items-center gap-2 font-mono text-[10px] text-champagne-300">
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
            <div className="rounded-xl border border-white/10 bg-black/45 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-bone-50">
                <KeyRound className="h-4 w-4 text-titanium-300" />
                Session &amp; Permission Guard
              </div>
              <p className="mt-2 text-[11px] text-bone-400">
                JWT / HTTP-only cookie authentication with role middleware and route protection.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/45 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-bone-50">
                <Webhook className="h-4 w-4 text-champagne-300" />
                Connected REST Adapters
              </div>
              <p className="mt-2 text-[11px] text-bone-400">
                Centralized external API adapters with schema validation and structured error states.
              </p>
            </div>
          </div>
        </BrowserChrome>
      );
  }
}
