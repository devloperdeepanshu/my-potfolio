import React, { useState } from 'react';
import {
  Activity,
  BarChart3,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  Gamepad2,
  GraduationCap,
  Layers,
  MapPin,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Wifi,
} from 'lucide-react';

/**
 * Renders either a real screenshot (once provided in `project.image`)
 * or a sharp, dark-mode product interface preview crafted specifically
 * for each real project's verified architecture & modules.
 */
function ProjectPreview({ project, detailed = false }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.image && !imgFailed) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#0A0B0F]">
        <img
          src={project.image}
          alt={`${project.title} interface preview`}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/60 via-transparent to-transparent" />
      </div>
    );
  }

  const heightClass = detailed ? 'min-h-[340px] sm:min-h-[420px]' : 'h-full';

  return (
    <div
      className={`relative flex ${heightClass} w-full flex-col overflow-hidden bg-[#090A0F] select-none`}
    >
      {/* Subtle architectural dot glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 82% 18%, rgba(198,244,50,0.09), transparent 45%)',
        }}
      />

      {/* Minimal OS Window Chrome */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/[0.06] bg-white/[0.02] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
        </div>
        <div className="rounded-sm border border-white/[0.06] bg-[#0C0D12] px-2.5 py-0.5 font-mono text-[9px] tracking-wider text-zinc-400">
          {project.slug}.app / workspace
        </div>
        <span className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-accent">
          <Wifi className="h-2.5 w-2.5" />
          UI Mockup
        </span>
      </div>

      {/* Tailored Product Interface Mockup */}
      <div className="relative z-10 flex-1 p-4 sm:p-5">
        {project.previewType === 'swiftdesk' && <SwiftDeskMockup />}
        {project.previewType === 'chaap' && <ChaapMockup />}
        {project.previewType === 'gaming' && <GamingMockup />}
        {project.previewType === 'freshpress' && <FreshPressMockup />}
        {project.previewType === 'karandeep' && <KarandeepMockup />}
        {project.previewType === 'results' && <ResultsMockup />}
        {project.previewType === 'xaxis' && <XAxisMockup />}
        {project.previewType === 'rk' && <RkMockup />}
      </div>

      {/* Subtle footer bar indicating interactive preview (never overlaps content) */}
      <div className="relative z-10 flex flex-none items-center justify-between border-t border-white/[0.05] bg-white/[0.015] px-4 py-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-zinc-500">
        <span>{project.timeframe}</span>
        <span>Interactive Interface Preview</span>
      </div>
    </div>
  );
}

function SwiftDeskMockup() {
  const tables = [
    { id: 'T01', state: 'active', label: 'KDS Sent' },
    { id: 'T02', state: 'idle', label: 'Open' },
    { id: 'T03', state: 'qr', label: 'QR Order' },
    { id: 'T04', state: 'active', label: 'Preparing' },
    { id: 'T05', state: 'idle', label: 'Open' },
    { id: 'T06', state: 'qr', label: 'Billed' },
  ];

  return (
    <div className="grid h-full grid-cols-12 gap-3">
      {/* Sidebar */}
      <div className="hidden flex-col justify-between rounded-sm border border-white/[0.06] bg-white/[0.02] p-2.5 sm:col-span-3 sm:flex">
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 font-display text-[11px] font-semibold text-zinc-100">
            <Layers className="h-3.5 w-3.5 text-accent" />
            SwiftDesk
          </div>
          {['POS Billing', 'Live KDS', 'Tables & QR', 'Staff / RBAC', 'Reports'].map((item, i) => (
            <div
              key={item}
              className={`rounded-sm px-2 py-1 font-mono text-[9px] ${
                i === 1
                  ? 'border border-accent/30 bg-accent/10 text-accent'
                  : 'text-zinc-500'
              }`}
            >
              {item}
            </div>
          ))}
        </div>
        <div className="rounded-sm border border-white/[0.06] bg-[#0C0D12] p-1.5 font-mono text-[8px] text-zinc-500">
          Tenant: Isolated
        </div>
      </div>

      {/* Main Board */}
      <div className="col-span-12 flex flex-col gap-3 sm:col-span-9">
        <div className="grid grid-cols-3 gap-2">
          {[
            { k: 'Mode', v: 'Multi-Tenant' },
            { k: 'Sync', v: 'Socket.IO' },
            { k: 'Console', v: 'Super Admin' },
          ].map((stat) => (
            <div
              key={stat.k}
              className="rounded-sm border border-white/[0.06] bg-white/[0.02] p-2.5"
            >
              <p className="font-mono text-[8px] uppercase tracking-wider text-zinc-500">{stat.k}</p>
              <p className="mt-1 font-display text-[11px] font-medium text-zinc-100">{stat.v}</p>
            </div>
          ))}
        </div>

        <div className="grid flex-1 grid-cols-3 gap-2">
          {tables.map((t) => (
            <div
              key={t.id}
              className={`flex flex-col justify-between rounded-sm border p-2.5 ${
                t.state === 'qr'
                  ? 'border-accent/40 bg-accent/[0.06]'
                  : t.state === 'active'
                    ? 'border-white/15 bg-white/[0.04]'
                    : 'border-white/[0.06] bg-white/[0.01]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold text-zinc-100">{t.id}</span>
                <QrCode
                  className={`h-3 w-3 ${t.state === 'qr' ? 'text-accent' : 'text-zinc-600'}`}
                />
              </div>
              <span
                className={`mt-3 font-mono text-[8px] uppercase tracking-wider ${
                  t.state === 'qr'
                    ? 'text-accent'
                    : t.state === 'active'
                      ? 'text-zinc-300'
                      : 'text-zinc-600'
                }`}
              >
                {t.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ChaapMockup() {
  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5">
          <span className="rounded-sm border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-[9px] text-accent">
            Brand A · Chaap
          </span>
          <span className="rounded-sm border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 font-mono text-[9px] text-zinc-400">
            Brand B · Dosa
          </span>
        </div>
        <ShoppingBag className="h-3.5 w-3.5 text-zinc-500" />
      </div>

      <div className="space-y-2">
        {[
          { name: 'Tandoori Platter', meta: 'Half / Full Variant', tag: 'Menu Schema' },
          { name: 'Masala Dosa Combo', meta: 'Custom Add-Ons', tag: 'Brand B' },
          { name: 'Order Tracker Flow', meta: 'Placed -> Preparing -> Ready', tag: 'Live Sync' },
        ].map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between rounded-sm border border-white/[0.07] bg-white/[0.025] px-3 py-2.5"
          >
            <div>
              <p className="font-display text-xs font-medium text-zinc-100">{item.name}</p>
              <p className="font-mono text-[9px] text-zinc-500">{item.meta}</p>
            </div>
            <span className="rounded-sm border border-white/10 bg-[#0C0D12] px-2 py-0.5 font-mono text-[8px] uppercase text-zinc-300">
              {item.tag}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between rounded-sm border border-accent/25 bg-accent/[0.05] px-3 py-2">
        <span className="font-mono text-[9px] text-zinc-300">Admin App · Capacitor Android</span>
        <span className="font-mono text-[9px] font-semibold uppercase text-accent">Web Push</span>
      </div>
    </div>
  );
}

function GamingMockup() {
  const stations = [
    { name: 'PS5-01', timer: '00:42:18', status: 'LIVE', active: true },
    { name: 'PC-04', timer: '01:14:05', status: 'EXT +30m', active: true },
    { name: 'PS5-02', timer: '00:00:00', status: 'BOOKED', active: false },
    { name: 'PC-07', timer: '00:18:52', status: 'LIVE', active: true },
  ];

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-zinc-400">
        <span className="flex items-center gap-1.5 text-zinc-200">
          <Gamepad2 className="h-3.5 w-3.5 text-accent" />
          Live Stations Dashboard
        </span>
        <span className="text-accent">SSE 1s Sync</span>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {stations.map((s) => (
          <div
            key={s.name}
            className={`rounded-sm border p-3 ${
              s.active
                ? 'border-white/15 bg-white/[0.03]'
                : 'border-dashed border-white/10 bg-white/[0.01]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-semibold text-zinc-100">{s.name}</span>
              <span
                className={`rounded-sm px-1.5 py-0.5 font-mono text-[7px] font-semibold ${
                  s.active ? 'bg-accent/15 text-accent' : 'bg-zinc-800 text-zinc-400'
                }`}
              >
                {s.status}
              </span>
            </div>
            <div className="mt-2.5 flex items-center gap-1.5 font-mono text-sm tabular-nums text-zinc-200">
              <Clock className="h-3 w-3 text-zinc-500" />
              {s.timer}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between rounded-sm border border-white/[0.07] bg-white/[0.02] px-3 py-2 font-mono text-[9px] text-zinc-400">
        <span>Self-Booking Code: BK-XXXXXX</span>
        <span className="text-zinc-200">PDF / XLSX</span>
      </div>
    </div>
  );
}

function FreshPressMockup() {
  const stages = [
    { label: 'Order Logged', done: true },
    { label: 'In Processing', done: true },
    { label: 'Ready for Pickup', done: false },
  ];

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-mono text-[8px] uppercase tracking-wider text-zinc-500">
            Customer Tracking Portal
          </p>
          <p className="font-display text-sm font-medium text-zinc-100">Order #FP-10001</p>
        </div>
        <span className="rounded-sm border border-accent/35 bg-accent/10 px-2 py-0.5 font-mono text-[9px] text-accent">
          Socket.IO Live
        </span>
      </div>

      <div className="space-y-2.5 rounded-sm border border-white/[0.07] bg-white/[0.02] p-3">
        {stages.map((st, idx) => (
          <div key={st.label} className="flex items-center gap-3">
            <CheckCircle2
              className={`h-3.5 w-3.5 ${st.done ? 'text-accent' : 'text-zinc-700'}`}
            />
            <span
              className={`flex-1 font-mono text-[10px] ${
                st.done ? 'text-zinc-100' : 'text-zinc-500'
              }`}
            >
              {st.label}
            </span>
            <span className="font-mono text-[8px] text-zinc-600">0{idx + 1}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 font-mono text-[9px]">
        <div className="rounded-sm border border-white/[0.06] bg-[#0C0D12] px-2.5 py-2 text-zinc-400">
          Lookup: Order ID / Phone
        </div>
        <div className="rounded-sm border border-white/[0.06] bg-[#0C0D12] px-2.5 py-2 text-zinc-400">
          Target: Web + Android
        </div>
      </div>
    </div>
  );
}

function KarandeepMockup() {
  return (
    <div className="grid h-full grid-cols-12 gap-3">
      <div className="col-span-7 flex flex-col justify-between gap-2.5">
        <div className="rounded-sm border border-white/[0.08] bg-white/[0.025] p-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase text-accent">
              <ShieldCheck className="h-3.5 w-3.5" />
              HMAC-SHA256 QR
            </span>
            <span className="font-mono text-[8px] text-zinc-500">Verified</span>
          </div>
          <p className="mt-2 font-display text-xs font-medium text-zinc-100">
            Dine-In Ordering &amp; Signed Table Validation
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {[
            { icon: FileSpreadsheet, label: 'ExcelJS Reports', sub: '.xlsx & .csv' },
            { icon: Activity, label: 'PDFKit Invoices', sub: 'Printable QRs' },
          ].map((b) => (
            <div
              key={b.label}
              className="rounded-sm border border-white/[0.06] bg-white/[0.02] p-2.5"
            >
              <b.icon className="h-3.5 w-3.5 text-zinc-400" />
              <p className="mt-2 font-display text-[11px] font-medium text-zinc-100">{b.label}</p>
              <p className="font-mono text-[8px] text-zinc-500">{b.sub}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="col-span-5 flex flex-col items-center justify-center rounded-sm border border-white/[0.08] bg-white/[0.02] p-3 text-center">
        <div className="rounded-sm border border-accent/40 bg-accent/[0.06] p-3">
          <QrCode className="h-12 w-12 text-accent" />
        </div>
        <p className="mt-2.5 font-mono text-[9px] uppercase tracking-wider text-zinc-300">
          Table Signature
        </p>
        <p className="mt-0.5 font-mono text-[8px] text-zinc-600">Anti-Spoof Token</p>
      </div>
    </div>
  );
}

function ResultsMockup() {
  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-zinc-300">
          <MapPin className="h-3.5 w-3.5 text-accent" />
          Location Result Feed
        </span>
        <span className="font-mono text-[8px] text-zinc-500">Monthly Archive</span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {['Location A', 'Location B', 'Location C', 'Maintenance App'].map((loc, idx) => (
          <div
            key={loc}
            className="rounded-sm border border-white/[0.07] bg-white/[0.02] px-3 py-2.5"
          >
            <p className="font-mono text-[8px] uppercase text-zinc-500">{loc}</p>
            <p
              className={`mt-1.5 font-mono text-[10px] ${
                idx === 3 ? 'text-accent' : 'text-zinc-200'
              }`}
            >
              {idx === 3 ? 'Preview Toggle' : 'Published Record'}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-sm border border-white/[0.06] bg-[#0C0D12] px-3 py-2 font-mono text-[9px] text-zinc-400">
        Waiting numbers strictly hidden at API layer
      </div>
    </div>
  );
}

function XAxisMockup() {
  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 font-display text-xs font-medium text-zinc-100">
          <GraduationCap className="h-4 w-4 text-accent" />
          Institute Management Backend
        </span>
        <span className="font-mono text-[8px] uppercase text-accent">Cloudinary</span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {['Notices API', 'Faculty Media', 'Test Schemas'].map((m) => (
          <div
            key={m}
            className="rounded-sm border border-white/[0.07] bg-white/[0.02] p-2.5 text-center"
          >
            <p className="font-mono text-[9px] text-zinc-200">{m}</p>
            <div className="mx-auto mt-2 h-1 w-8 rounded-full bg-accent/40" />
          </div>
        ))}
      </div>

      <div className="rounded-sm border border-white/[0.06] bg-white/[0.02] px-3 py-2 font-mono text-[9px] text-zinc-500">
        Models: User · Notice · Teacher · Tests · Progress
      </div>
    </div>
  );
}

function RkMockup() {
  const bars = [42, 68, 54, 86, 62, 92, 74];
  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase text-zinc-300">
          <BarChart3 className="h-3.5 w-3.5 text-accent" />
          Executive Analytics Suite
        </span>
        <span className="flex items-center gap-1 font-mono text-[8px] text-accent">
          <Sparkles className="h-2.5 w-2.5" />
          3D Web + KPIs
        </span>
      </div>

      <div className="flex h-24 items-end gap-2 rounded-sm border border-white/[0.06] bg-white/[0.015] p-3">
        {bars.map((h, i) => (
          <div
            key={i}
            style={{ height: `${h}%` }}
            className={`flex-1 rounded-t-[2px] ${
              i === 5 ? 'bg-accent/80' : 'bg-white/15'
            }`}
          />
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5 font-mono text-[8px] text-zinc-500">
        {['CEO', 'Sales', 'HR', 'Finance', 'Marketing', 'E-Commerce'].map((d) => (
          <span
            key={d}
            className="rounded-sm border border-white/[0.06] bg-[#0C0D12] px-2 py-0.5"
          >
            {d}
          </span>
        ))}
      </div>
    </div>
  );
}

export default ProjectPreview;
