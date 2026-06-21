/**
 * Bespoke per-project UI mini-scenes (the per-section "wow").
 * Hue-driven, believable content — no lorem, no grey placeholders.
 * Pure CSS/SVG so they stay crisp and need no image assets.
 */

function Frame({ children, hue }: { children: React.ReactNode; hue: number }) {
  const glow = `oklch(0.85 0.18 ${hue})`
  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl border border-[var(--glass-line)] bg-[oklch(0.17_0.03_282)] p-4 shadow-2xl"
      style={{ boxShadow: `0 30px 80px -30px oklch(0.6 0.18 ${hue} / 0.45)` }}
    >
      {/* top chrome */}
      <div className="mb-4 flex items-center gap-1.5">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full" style={{ background: glow }} />
      </div>
      {children}
    </div>
  )
}

function Bar({ w, c = 'bg-white/10', h = 'h-2.5' }: { w: string; c?: string; h?: string }) {
  return <span className={`block rounded-full ${h} ${c}`} style={{ width: w }} />
}

/* ── 01 · Aurora Banking ─────────────────────────────────────────── */
function Banking({ hue }: { hue: number }) {
  const accent = `oklch(0.86 0.18 ${hue})`
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="space-y-1.5">
          <p className="text-[10px] uppercase tracking-widest text-white/40">Total balance</p>
          <p className="font-display text-2xl font-semibold text-white">$12,480.20</p>
        </div>
        <span
          className="rounded-full px-3 py-1 text-[11px] font-medium"
          style={{ background: accent, color: '#11121a' }}
        >
          +2.4%
        </span>
      </div>
      <div
        className="relative h-24 overflow-hidden rounded-xl p-3"
        style={{ background: `linear-gradient(135deg, oklch(0.5 0.2 ${hue}), oklch(0.4 0.14 ${hue + 40}))` }}
      >
        <p className="text-xs text-white/70">Aurora Platinum</p>
        <p className="absolute bottom-3 left-3 font-display text-sm tracking-[0.3em] text-white">
          •••• 4920
        </p>
      </div>
      <div className="space-y-2.5 pt-1">
        {[
          ['Spotify', '−$9.99'],
          ['Salary', '+$5,200'],
          ['Apartment', '−$1,840'],
        ].map(([label, amt]) => (
          <div key={label} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="size-6 rounded-full" style={{ background: `oklch(0.4 0.1 ${hue} / 0.6)` }} />
              <span className="text-xs text-white/70">{label}</span>
            </div>
            <span className="text-xs text-white/50">{amt}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── 02 · Pulse Analytics ────────────────────────────────────────── */
function Analytics({ hue }: { hue: number }) {
  const accent = `oklch(0.82 0.16 ${hue})`
  const pts = [28, 22, 30, 18, 24, 14, 20, 10, 16, 8]
  const path = pts
    .map((p, i) => `${(i / (pts.length - 1)) * 100},${p}`)
    .join(' ')
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2">
        {[
          ['Revenue', '$48.2k'],
          ['Active', '9,310'],
          ['Churn', '1.2%'],
        ].map(([l, v]) => (
          <div key={l} className="rounded-lg bg-white/[0.04] p-2.5">
            <p className="text-[9px] uppercase tracking-wider text-white/40">{l}</p>
            <p className="mt-1 font-display text-sm font-semibold text-white">{v}</p>
          </div>
        ))}
      </div>
      <div className="rounded-xl bg-white/[0.03] p-3">
        <svg viewBox="0 0 100 32" className="h-24 w-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`g${hue}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={accent} stopOpacity="0.4" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points={`0,32 ${path} 100,32`} fill={`url(#g${hue})`} />
          <polyline
            points={path}
            fill="none"
            stroke={accent}
            strokeWidth="1.2"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="mt-2 flex gap-3">
          {['Mon', 'Tue', 'Wed', 'Thu'].map((d) => (
            <span key={d} className="text-[9px] text-white/30">{d}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── 03 · Verde Health ───────────────────────────────────────────── */
function Health({ hue }: { hue: number }) {
  const accent = `oklch(0.78 0.16 ${hue})`
  return (
    <div className="space-y-3">
      <div
        className="flex items-center justify-between rounded-xl p-3"
        style={{ background: `oklch(0.4 0.12 ${hue} / 0.35)` }}
      >
        <div>
          <p className="text-[10px] uppercase tracking-widest text-white/45">Next appointment</p>
          <p className="mt-1 font-display text-sm font-semibold text-white">Dr. Levin · 9:30</p>
        </div>
        <span className="rounded-full px-3 py-1 text-[11px]" style={{ background: accent, color: '#11121a' }}>
          Join
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {[
          ['Steps', '8,240', 72],
          ['Heart', '68 bpm', 54],
        ].map(([l, v, pct]) => (
          <div key={l as string} className="flex items-center gap-3 rounded-xl bg-white/[0.04] p-3">
            <svg viewBox="0 0 36 36" className="size-10 -rotate-90">
              <circle cx="18" cy="18" r="15" fill="none" stroke="white" strokeOpacity="0.08" strokeWidth="3" />
              <circle
                cx="18" cy="18" r="15" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round"
                strokeDasharray={`${(pct as number) * 0.94} 100`}
              />
            </svg>
            <div>
              <p className="text-[9px] uppercase tracking-wider text-white/40">{l}</p>
              <p className="font-display text-xs font-semibold text-white">{v}</p>
            </div>
          </div>
        ))}
      </div>
      <Bar w="100%" h="h-9" c="bg-white/[0.04]" />
    </div>
  )
}

/* ── 04 · Orbit Commerce ─────────────────────────────────────────── */
function Commerce({ hue }: { hue: number }) {
  const accent = `oklch(0.84 0.17 ${hue})`
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3 rounded-xl bg-white/[0.04] p-3">
        <span className="size-12 rounded-lg" style={{ background: `linear-gradient(135deg, oklch(0.6 0.18 ${hue}), oklch(0.45 0.12 ${hue + 30}))` }} />
        <div className="flex-1">
          <p className="text-xs font-medium text-white">Orbit Headphones</p>
          <p className="text-[11px] text-white/45">Midnight · Qty 1</p>
        </div>
        <p className="font-display text-sm font-semibold text-white">$299</p>
      </div>
      <div className="space-y-2 rounded-xl bg-white/[0.03] p-3">
        {[
          ['Subtotal', '$299.00'],
          ['Shipping', 'Free'],
          ['Total', '$299.00'],
        ].map(([l, v], i) => (
          <div key={l} className={`flex justify-between text-xs ${i === 2 ? 'pt-1 font-semibold text-white' : 'text-white/50'}`}>
            <span>{l}</span>
            <span>{v}</span>
          </div>
        ))}
      </div>
      <button
        className="w-full rounded-full py-3 text-center font-display text-sm font-semibold"
        style={{ background: accent, color: '#11121a' }}
      >
        Pay in 3 taps
      </button>
    </div>
  )
}

const scenes: Record<string, (p: { hue: number }) => React.ReactNode> = {
  aurora: Banking,
  pulse: Analytics,
  verde: Health,
  orbit: Commerce,
}

export function ProjectMockup({ id, hue }: { id: string; hue: number }) {
  const Scene = scenes[id] ?? Banking
  return (
    <Frame hue={hue}>
      <Scene hue={hue} />
    </Frame>
  )
}
