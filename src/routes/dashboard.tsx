import { useEffect, useMemo, useState, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Toaster } from "@/components/ui/sonner";
import { ConnectWalletButton } from "@/components/connect-wallet";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Activity,
  Bot,
  Coins,
  Copy,
  Download,
  Eye,
  EyeOff,
  Filter,
  Gauge,
  Key,
  LayoutGrid,
  LogOut,
  Plus,
  Power,
  Search,
  Settings as SettingsIcon,
  ShieldCheck,
  Sparkles,
  Wallet,
  Wrench,
  X,
  Zap,
} from "lucide-react";

const ICONS = "https://qclay.design/lovable/codeba/icons/";
import relayrLogoAsset from "@/assets/relayr-logo.png.asset.json";
const logoUrl = relayrLogoAsset.url;

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "RELAYR — Operator Console" },
      {
        name: "description",
        content:
          "Operator Console — manage robots, monitor paid actions, track earnings, and verify proof on Solana.",
      },
    ],
  }),
  component: Dashboard,
});

/* ---------------- Data ---------------- */

type Robot = {
  id: string;
  name: string;
  status: "live" | "idle" | "offline";
  actions24h: number;
  earnings24h: number;
  uptime: number;
  region: string;
};

const INITIAL_ROBOTS: Robot[] = [
  { id: "rbt_01", name: "Arm-Alpha", status: "live", actions24h: 412, earnings24h: 18.42, uptime: 99.6, region: "us-west" },
  { id: "rbt_02", name: "Rover-Bravo", status: "live", actions24h: 286, earnings24h: 12.04, uptime: 98.1, region: "eu-central" },
  { id: "rbt_03", name: "Claw-Charlie", status: "idle", actions24h: 51, earnings24h: 2.18, uptime: 92.3, region: "us-east" },
  { id: "rbt_04", name: "Drone-Delta", status: "offline", actions24h: 0, earnings24h: 0, uptime: 0, region: "ap-south" },
];

type ActionRow = {
  id: string;
  ts: string;
  robot: string;
  type: string;
  user: string;
  amount: number;
  proof: string;
  status: "settled" | "pending" | "disputed";
};

const ACTIONS: ActionRow[] = Array.from({ length: 24 }).map((_, i) => {
  const robots = ["Arm-Alpha", "Rover-Bravo", "Claw-Charlie", "Drone-Delta"];
  const types = ["grasp", "move", "scan", "lift", "rotate", "stream"];
  const statuses: ActionRow["status"][] = ["settled", "settled", "settled", "pending", "settled", "disputed"];
  return {
    id: "act_" + (1000 + i).toString(16),
    ts: `${(14 - Math.floor(i / 4)).toString().padStart(2, "0")}:${(59 - (i * 7) % 60).toString().padStart(2, "0")}`,
    robot: robots[i % robots.length],
    type: types[i % types.length],
    user: "wlt_" + (Math.random().toString(36).slice(2, 6)),
    amount: +(0.02 + (i % 9) * 0.07).toFixed(3),
    proof: "0x" + Math.random().toString(16).slice(2, 10),
    status: statuses[i % statuses.length],
  };
});

const PAYOUTS = [
  { date: "Jun 28", amount: 412.88, tx: "5Hf…q1Yp", status: "settled" },
  { date: "Jun 21", amount: 388.41, tx: "9Kb…r2Lz", status: "settled" },
  { date: "Jun 14", amount: 401.20, tx: "2Aa…p4Mn", status: "settled" },
  { date: "Jun 07", amount: 366.05, tx: "7Tt…k8Vc", status: "settled" },
];

/* ---------------- Helpers ---------------- */

function classNames(...c: (string | false | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={classNames(
        "relative rounded-2xl bg-[#0F0D0F] border border-white/10 outline outline-[1.30px] outline-white/5",
        className,
      )}
    >
      {children}
    </div>
  );
}

function StatBadge({ tone, children }: { tone: "live" | "idle" | "offline" | "settled" | "pending" | "disputed"; children: ReactNode }) {
  const map: Record<string, string> = {
    live: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
    idle: "bg-amber-500/15 text-amber-300 border-amber-400/30",
    offline: "bg-neutral-500/15 text-neutral-300 border-neutral-400/20",
    settled: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
    pending: "bg-blue-500/15 text-blue-300 border-blue-400/30",
    disputed: "bg-rose-500/15 text-rose-300 border-rose-400/30",
  };
  return (
    <span className={classNames("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide", map[tone])}>
      <span className={classNames("w-1.5 h-1.5 rounded-full", tone === "live" || tone === "settled" ? "bg-emerald-400" : tone === "idle" || tone === "pending" ? "bg-amber-400" : tone === "disputed" ? "bg-rose-400" : "bg-neutral-400")} />
      {children}
    </span>
  );
}

function PrimaryBtn({ children, onClick, className }: { children: ReactNode; onClick?: () => void; className?: string }) {
  return (
    <button
      onClick={onClick}
      className={classNames(
        "inline-flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg h-9 px-4 transition-colors",
        className,
      )}
    >
      {children}
    </button>
  );
}

function GhostBtn({ children, onClick, className }: { children: ReactNode; onClick?: () => void; className?: string }) {
  return (
    <button
      onClick={onClick}
      className={classNames(
        "inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-neutral-100 text-sm font-medium rounded-lg h-9 px-4 transition-colors border border-white/10",
        className,
      )}
    >
      {children}
    </button>
  );
}

/* ---------------- Dashboard ---------------- */

type TabKey = "overview" | "robots" | "actions" | "earnings" | "proof" | "settings";

const TABS: { key: TabKey; label: string; icon: typeof LayoutGrid }[] = [
  { key: "overview", label: "Overview", icon: LayoutGrid },
  { key: "robots", label: "Robots", icon: Bot },
  { key: "actions", label: "Actions", icon: Activity },
  { key: "earnings", label: "Earnings", icon: Wallet },
  { key: "proof", label: "Proof-of-Action", icon: ShieldCheck },
  { key: "settings", label: "Settings", icon: SettingsIcon },
];

function Dashboard() {
  const [tab, setTab] = useState<TabKey>("overview");
  const [robots, setRobots] = useState<Robot[]>(INITIAL_ROBOTS);
  const [showRegister, setShowRegister] = useState(false);
  const [showPayout, setShowPayout] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);
  const [showLogout, setShowLogout] = useState(false);
  const [query, setQuery] = useState("");

  const totals = useMemo(() => {
    const actions = robots.reduce((s, r) => s + r.actions24h, 0);
    const earnings = robots.reduce((s, r) => s + r.earnings24h, 0);
    const live = robots.filter((r) => r.status === "live").length;
    return { actions, earnings, live, uptime: 99.2 };
  }, [robots]);

  return (
    <div className="min-h-screen bg-black text-neutral-100">
      <Toaster theme="dark" position="bottom-right" />
      {/* Top bar */}
      <header className="sticky top-0 z-30 backdrop-blur bg-black/70 border-b border-white/10">
        <div className="flex items-center gap-4 px-5 h-16">
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <img src={logoUrl} alt="RELAYR" width={36} height={36} />
            <span className="hidden sm:inline text-sm font-medium tracking-tight text-neutral-100/80">Operator Console</span>
          </Link>
          <div className="hidden md:flex items-center ml-6 gap-2 flex-1 max-w-md bg-white/5 border border-white/10 rounded-lg px-3 h-9">
            <Search className="w-4 h-4 opacity-60" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search robots, actions, wallets…"
              className="bg-transparent outline-none text-sm flex-1 placeholder:text-neutral-500"
            />
            <span className="hidden lg:inline text-[10px] text-neutral-500 border border-white/10 rounded px-1.5 py-0.5">⌘K</span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <GhostBtn onClick={() => toast.success("Webhook test fired", { description: "POST → https://your.app/webhook" })}>
              <Zap className="w-4 h-4" /> <span className="hidden sm:inline">Test webhook</span>
            </GhostBtn>
            <ConnectWalletButton />
            <PrimaryBtn onClick={() => setShowRegister(true)}>
              <Plus className="w-4 h-4" /> <span className="hidden sm:inline">Register robot</span>
            </PrimaryBtn>
            <button
              onClick={() => setShowLogout(true)}
              className="ml-1 w-9 h-9 grid place-items-center rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              aria-label="Account"
            >
              <span className="text-xs font-medium">OP</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col gap-1 w-60 shrink-0 p-4 border-r border-white/10 min-h-[calc(100vh-64px)] sticky top-16 self-start">
          {TABS.map((t, i) => {
            const Icon = t.icon;
            const active = tab === t.key;
            return (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={classNames(
                  "flex items-center gap-3 px-3 h-10 rounded-lg text-sm transition-colors anim-rise text-left",
                  active
                    ? "bg-white/10 text-white border border-white/10"
                    : "text-neutral-400 hover:text-white hover:bg-white/5",
                )}
                style={{ animationDelay: `${80 + i * 40}ms` }}
              >
                <Icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
          <div className="mt-auto pt-4 border-t border-white/10 mt-6">
            <button
              onClick={() => toast.message("Docs opening", { description: "Visit docs.relayr.dev" })}
              className="flex items-center gap-3 px-3 h-10 w-full rounded-lg text-sm text-neutral-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              <Sparkles className="w-4 h-4" /> Docs & SDK
            </button>
          </div>
        </aside>

        {/* Mobile tab pills */}
        <nav className="md:hidden fixed bottom-3 left-3 right-3 z-30 flex gap-1 overflow-x-auto bg-[#0F0D0F]/95 backdrop-blur border border-white/10 rounded-2xl p-1.5">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.key;
            return (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={classNames(
                  "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl text-[10px] shrink-0",
                  active ? "bg-white/10 text-white" : "text-neutral-400",
                )}
              >
                <Icon className="w-4 h-4" />
                {t.label.split(" ")[0]}
              </button>
            );
          })}
        </nav>

        {/* Main */}
        <main className="flex-1 min-w-0 p-5 sm:p-7 pb-28 md:pb-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {tab === "overview" && (
                <Overview
                  totals={totals}
                  onRegister={() => setShowRegister(true)}
                  onPayout={() => setShowPayout(true)}
                  robots={robots}
                />
              )}
              {tab === "robots" && (
                <Robots
                  robots={robots}
                  setRobots={setRobots}
                  onRegister={() => setShowRegister(true)}
                  query={query}
                />
              )}
              {tab === "actions" && <Actions query={query} />}
              {tab === "earnings" && <Earnings onPayout={() => setShowPayout(true)} />}
              {tab === "proof" && <Proof />}
              {tab === "settings" && <SettingsPane onReveal={() => setShowApiKey(true)} />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Dialogs */}
      <RegisterRobotDialog
        open={showRegister}
        onOpenChange={setShowRegister}
        onCreate={(name, region) => {
          const id = "rbt_" + (robots.length + 1).toString().padStart(2, "0");
          setRobots((rs) => [
            { id, name, status: "live", actions24h: 0, earnings24h: 0, uptime: 100, region },
            ...rs,
          ]);
          toast.success(`Robot ${name} registered`, { description: `Module IDs: pay, access, proof` });
        }}
      />
      <PayoutDialog
        open={showPayout}
        onOpenChange={setShowPayout}
        balance={totals.earnings}
        onConfirm={(amt) => toast.success("Payout queued", { description: `${amt.toFixed(2)} USDC → operator wallet` })}
      />
      <ApiKeyDialog open={showApiKey} onOpenChange={setShowApiKey} />
      <ConfirmDialog
        open={showLogout}
        onOpenChange={setShowLogout}
        title="Sign out of console?"
        description="You can sign back in any time with your operator wallet."
        confirmLabel="Sign out"
        icon={<LogOut className="w-5 h-5" />}
        onConfirm={() => toast.message("Signed out", { description: "Returning to landing." })}
      />
    </div>
  );
}

/* ---------------- Overview ---------------- */

function Overview({
  totals,
  onRegister,
  onPayout,
  robots,
}: {
  totals: { actions: number; earnings: number; live: number; uptime: number };
  onRegister: () => void;
  onPayout: () => void;
  robots: Robot[];
}) {
  const stats = [
    { label: "Paid actions (24h)", value: totals.actions.toLocaleString(), delta: "+12.4%", icon: Activity },
    { label: "Earnings (24h)", value: `$${totals.earnings.toFixed(2)}`, delta: "+8.1%", icon: Coins },
    { label: "Live robots", value: `${totals.live} / ${robots.length}`, delta: "stable", icon: Bot },
    { label: "Network uptime", value: `${totals.uptime}%`, delta: "30d", icon: Gauge },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-medium tracking-tight">Overview</h1>
          <p className="text-neutral-400 mt-1 text-sm">Live operator metrics, settled to Solana every block.</p>
        </div>
        <div className="flex gap-2">
          <GhostBtn onClick={onPayout}><Wallet className="w-4 h-4" /> Payout</GhostBtn>
          <PrimaryBtn onClick={onRegister}><Plus className="w-4 h-4" /> Register robot</PrimaryBtn>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className="p-5 anim-rise" >
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[12px] uppercase tracking-wider text-neutral-400">{s.label}</div>
                  <div className="text-3xl font-medium mt-2">{s.value}</div>
                </div>
                <div className="w-9 h-9 grid place-items-center rounded-lg bg-blue-500/10 border border-blue-400/20 text-blue-300">
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="text-xs text-emerald-300 mt-3">{s.delta}</div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <Card className="xl:col-span-2 p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium">Actions volume</div>
              <div className="text-xs text-neutral-400">Last 14 days · per-action billing</div>
            </div>
            <div className="flex gap-1">
              {["1d", "7d", "14d", "30d"].map((r, i) => (
                <button
                  key={r}
                  onClick={() => toast.message(`Range: ${r}`)}
                  className={classNames(
                    "px-2.5 py-1 rounded-md text-xs",
                    i === 2 ? "bg-white/10 text-white" : "text-neutral-400 hover:bg-white/5",
                  )}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
          <Sparkline />
        </Card>

        <Card className="p-5">
          <div className="text-sm font-medium">Fee split (this week)</div>
          <div className="text-xs text-neutral-400 mb-4">Where every paid action flows</div>
          <FeeSplit />
        </Card>
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="flex items-center justify-between p-5">
          <div>
            <div className="text-sm font-medium">Recent actions</div>
            <div className="text-xs text-neutral-400">Real-time paid-action stream</div>
          </div>
          <GhostBtn onClick={() => toast.message("CSV export", { description: "Download will start." })}>
            <Download className="w-4 h-4" /> Export
          </GhostBtn>
        </div>
        <ActionsTable rows={ACTIONS.slice(0, 6)} compact />
      </Card>
    </div>
  );
}

function Sparkline() {
  const data = [12, 18, 14, 22, 28, 24, 30, 26, 34, 38, 32, 44, 41, 52];
  const max = Math.max(...data);
  return (
    <div className="mt-5 h-44 w-full flex items-end gap-1.5">
      {data.map((v, i) => (
        <motion.div
          key={i}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: `${(v / max) * 100}%`, opacity: 1 }}
          transition={{ delay: i * 0.04, duration: 0.5, ease: "easeOut" }}
          className="flex-1 bg-gradient-to-t from-blue-500/30 to-blue-400 rounded-md"
        />
      ))}
    </div>
  );
}

function FeeSplit() {
  const parts = [
    { label: "Operator", pct: 88, color: "bg-blue-400" },
    { label: "Stakers", pct: 5, color: "bg-emerald-400" },
    { label: "Treasury", pct: 4, color: "bg-amber-400" },
    { label: "Burn", pct: 3, color: "bg-rose-400" },
  ];
  return (
    <div>
      <div className="flex h-3 w-full rounded-full overflow-hidden bg-white/5">
        {parts.map((p) => (
          <motion.div
            key={p.label}
            initial={{ width: 0 }}
            animate={{ width: `${p.pct}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={p.color}
          />
        ))}
      </div>
      <div className="mt-4 space-y-2">
        {parts.map((p) => (
          <div key={p.label} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <span className={classNames("w-2 h-2 rounded-full", p.color)} />
              <span className="text-neutral-300">{p.label}</span>
            </div>
            <span className="text-neutral-400">{p.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Robots ---------------- */

function Robots({
  robots,
  setRobots,
  onRegister,
  query,
}: {
  robots: Robot[];
  setRobots: (u: (r: Robot[]) => Robot[]) => void;
  onRegister: () => void;
  query: string;
}) {
  const filtered = robots.filter((r) =>
    !query ? true : (r.name + r.id + r.region).toLowerCase().includes(query.toLowerCase()),
  );

  const toggle = (id: string) => {
    setRobots((rs) =>
      rs.map((r) =>
        r.id === id
          ? { ...r, status: r.status === "live" ? "offline" : "live" }
          : r,
      ),
    );
    toast.success("Robot state updated");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-medium tracking-tight">Robots</h1>
          <p className="text-neutral-400 mt-1 text-sm">Fleet view · click a row to manage modules & pricing.</p>
        </div>
        <PrimaryBtn onClick={onRegister}><Plus className="w-4 h-4" /> Register robot</PrimaryBtn>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((r, i) => (
          <Card key={r.id} className="p-5 anim-rise" >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-400/20 grid place-items-center">
                  <Bot className="w-5 h-5 text-blue-300" />
                </div>
                <div>
                  <div className="font-medium">{r.name}</div>
                  <div className="text-xs text-neutral-400">{r.id} · {r.region}</div>
                </div>
              </div>
              <StatBadge tone={r.status}>{r.status}</StatBadge>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-5">
              <Metric label="Actions / 24h" value={r.actions24h.toLocaleString()} />
              <Metric label="Earned" value={`$${r.earnings24h.toFixed(2)}`} />
              <Metric label="Uptime" value={`${r.uptime}%`} />
            </div>
            <div className="flex gap-2 mt-5">
              <GhostBtn className="flex-1" onClick={() => toggle(r.id)}>
                <Power className="w-4 h-4" /> {r.status === "live" ? "Pause" : "Activate"}
              </GhostBtn>
              <GhostBtn className="flex-1" onClick={() => toast.message(`Modules: pay, access, proof`)}>
                <Wrench className="w-4 h-4" /> Configure
              </GhostBtn>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-neutral-500">{label}</div>
      <div className="text-base font-medium mt-1">{value}</div>
    </div>
  );
}

/* ---------------- Actions ---------------- */

function Actions({ query }: { query: string }) {
  const [filter, setFilter] = useState<"all" | ActionRow["status"]>("all");
  const rows = ACTIONS.filter(
    (a) =>
      (filter === "all" || a.status === filter) &&
      (!query || (a.robot + a.user + a.type).toLowerCase().includes(query.toLowerCase())),
  );

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-medium tracking-tight">Actions</h1>
          <p className="text-neutral-400 mt-1 text-sm">Every paid invocation, anchored on Solana.</p>
        </div>
        <div className="flex gap-2 items-center">
          <div className="flex bg-white/5 border border-white/10 rounded-lg p-1">
            {(["all", "settled", "pending", "disputed"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={classNames(
                  "px-3 h-7 text-xs rounded-md capitalize",
                  filter === f ? "bg-white/10 text-white" : "text-neutral-400 hover:text-white",
                )}
              >
                {f}
              </button>
            ))}
          </div>
          <GhostBtn onClick={() => toast.success("Export started")}><Download className="w-4 h-4" /> Export</GhostBtn>
        </div>
      </div>

      <Card className="p-0 overflow-hidden">
        <ActionsTable rows={rows} />
      </Card>
    </div>
  );
}

function ActionsTable({ rows, compact }: { rows: ActionRow[]; compact?: boolean }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-[11px] uppercase tracking-wider text-neutral-500 border-t border-white/10">
            <th className="px-5 py-3 font-medium">Time</th>
            <th className="px-5 py-3 font-medium">Robot</th>
            <th className="px-5 py-3 font-medium">Action</th>
            <th className="px-5 py-3 font-medium">Wallet</th>
            <th className="px-5 py-3 font-medium">Amount</th>
            <th className="px-5 py-3 font-medium">Proof</th>
            <th className="px-5 py-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <motion.tr
              key={r.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.02 }}
              className="border-t border-white/5 hover:bg-white/[0.03]"
            >
              <td className="px-5 py-3 text-neutral-400 font-mono text-xs">{r.ts}</td>
              <td className="px-5 py-3">{r.robot}</td>
              <td className="px-5 py-3">
                <code className="text-xs bg-white/5 border border-white/10 rounded px-1.5 py-0.5">{r.type}()</code>
              </td>
              <td className="px-5 py-3 font-mono text-xs text-neutral-400">{r.user}</td>
              <td className="px-5 py-3 font-medium">${r.amount.toFixed(3)}</td>
              <td className="px-5 py-3">
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(r.proof);
                    toast.success("Proof hash copied");
                  }}
                  className="font-mono text-xs text-blue-300 hover:underline inline-flex items-center gap-1"
                >
                  {r.proof} <Copy className="w-3 h-3" />
                </button>
              </td>
              <td className="px-5 py-3"><StatBadge tone={r.status}>{r.status}</StatBadge></td>
            </motion.tr>
          ))}
          {rows.length === 0 && (
            <tr><td colSpan={7} className="px-5 py-10 text-center text-sm text-neutral-500">No actions match this filter.</td></tr>
          )}
        </tbody>
      </table>
      {compact && (
        <div className="px-5 py-3 border-t border-white/5 text-xs text-neutral-500">
          Showing latest {rows.length} · view all in Actions tab
        </div>
      )}
    </div>
  );
}

/* ---------------- Earnings ---------------- */

function Earnings({ onPayout }: { onPayout: () => void }) {
  const balance = 1248.66;
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-medium tracking-tight">Earnings</h1>
          <p className="text-neutral-400 mt-1 text-sm">Settled in USDC on Solana. Weekly auto-payout enabled.</p>
        </div>
        <PrimaryBtn onClick={onPayout}><Wallet className="w-4 h-4" /> Withdraw</PrimaryBtn>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 md:col-span-2 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl" />
          <div className="text-xs uppercase tracking-wider text-neutral-400">Available balance</div>
          <div className="text-5xl font-medium mt-3 tracking-tight">${balance.toFixed(2)}</div>
          <div className="text-sm text-neutral-400 mt-1">≈ {balance.toFixed(2)} USDC · next auto-payout in 2d 4h</div>
          <div className="flex gap-2 mt-6">
            <PrimaryBtn onClick={onPayout}>Withdraw now</PrimaryBtn>
            <GhostBtn onClick={() => toast.message("Auto-payout schedule opened")}>Schedule</GhostBtn>
          </div>
        </Card>
        <Card className="p-6">
          <div className="text-xs uppercase tracking-wider text-neutral-400">Lifetime earnings</div>
          <div className="text-3xl font-medium mt-3">$24,118.04</div>
          <div className="mt-5 space-y-2">
            <Row k="Fees paid" v="$241.18" />
            <Row k="Rewards (RLY)" v="14,820" />
            <Row k="Disputes" v="0" />
          </div>
        </Card>
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="p-5 flex items-center justify-between">
          <div className="text-sm font-medium">Payout history</div>
          <GhostBtn onClick={() => toast.success("Statement downloaded")}><Download className="w-4 h-4" /> Statement</GhostBtn>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-wider text-neutral-500 border-t border-white/10">
              <th className="px-5 py-3 font-medium">Date</th>
              <th className="px-5 py-3 font-medium">Amount</th>
              <th className="px-5 py-3 font-medium">Tx</th>
              <th className="px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {PAYOUTS.map((p) => (
              <tr key={p.tx} className="border-t border-white/5 hover:bg-white/[0.03]">
                <td className="px-5 py-3">{p.date}</td>
                <td className="px-5 py-3 font-medium">${p.amount.toFixed(2)}</td>
                <td className="px-5 py-3">
                  <button
                    onClick={() => {
                      navigator.clipboard?.writeText(p.tx);
                      toast.success("Tx copied");
                    }}
                    className="font-mono text-xs text-blue-300 hover:underline"
                  >
                    {p.tx}
                  </button>
                </td>
                <td className="px-5 py-3"><StatBadge tone="settled">settled</StatBadge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-neutral-400">{k}</span>
      <span className="font-medium">{v}</span>
    </div>
  );
}

/* ---------------- Proof ---------------- */

function Proof() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight">Proof-of-Action</h1>
        <p className="text-neutral-400 mt-1 text-sm">Every paid action commits an audit-grade hash to Solana via Light Protocol compression.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-5">
          <div className="text-xs uppercase tracking-wider text-neutral-400">Anchored today</div>
          <div className="text-3xl font-medium mt-3">2,481</div>
          <div className="text-xs text-emerald-300 mt-2">100% verified</div>
        </Card>
        <Card className="p-5">
          <div className="text-xs uppercase tracking-wider text-neutral-400">Validator quorum</div>
          <div className="text-3xl font-medium mt-3">17 / 17</div>
          <div className="text-xs text-neutral-400 mt-2">Alpenglow consensus</div>
        </Card>
        <Card className="p-5">
          <div className="text-xs uppercase tracking-wider text-neutral-400">Open disputes</div>
          <div className="text-3xl font-medium mt-3">0</div>
          <div className="text-xs text-neutral-400 mt-2">All challenges resolved</div>
        </Card>
      </div>

      <Card className="p-5">
        <div className="text-sm font-medium mb-4">Live proof stream</div>
        <div className="font-mono text-xs space-y-2 max-h-80 overflow-auto">
          {ACTIONS.slice(0, 14).map((a, i) => (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className="flex items-center gap-3 text-neutral-300"
            >
              <span className="text-neutral-500">{a.ts}</span>
              <span className="text-emerald-300">✓</span>
              <span className="text-blue-300">{a.proof}</span>
              <span className="text-neutral-500">←</span>
              <span>{a.robot}.{a.type}()</span>
            </motion.div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ---------------- Settings ---------------- */

function SettingsPane({ onReveal }: { onReveal: () => void }) {
  const [webhook, setWebhook] = useState("https://your.app/relayr/webhook");
  const [autopay, setAutopay] = useState(true);
  const [notify, setNotify] = useState(true);
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight">Settings</h1>
        <p className="text-neutral-400 mt-1 text-sm">Wallets, API keys, and notification preferences.</p>
      </div>

      <Card className="p-5">
        <div className="text-sm font-medium">Operator wallet</div>
        <div className="text-xs text-neutral-400 mb-4">All payouts settle to this address.</div>
        <div className="flex items-center gap-2 bg-black/40 border border-white/10 rounded-lg px-3 h-10">
          <Wallet className="w-4 h-4 text-blue-300" />
          <code className="text-xs flex-1 truncate">7Tt4kVcM2xJq8…Lp9oNm1A</code>
          <button
            onClick={() => { navigator.clipboard?.writeText("7Tt4kVcM2xJq8Lp9oNm1A"); toast.success("Address copied"); }}
            className="text-xs text-blue-300 hover:underline inline-flex items-center gap-1"
          >
            <Copy className="w-3 h-3" /> Copy
          </button>
        </div>
      </Card>

      <Card className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-medium flex items-center gap-2"><Key className="w-4 h-4 text-blue-300" /> API key</div>
            <div className="text-xs text-neutral-400 mt-1">Use in <code className="text-blue-300">new Relayr(&#123; apiKey &#125;)</code></div>
          </div>
          <GhostBtn onClick={onReveal}><Eye className="w-4 h-4" /> Reveal</GhostBtn>
        </div>
      </Card>

      <Card className="p-5">
        <div className="text-sm font-medium">Webhook endpoint</div>
        <div className="text-xs text-neutral-400 mb-4">We POST every settled action here.</div>
        <div className="flex gap-2">
          <input
            value={webhook}
            onChange={(e) => setWebhook(e.target.value)}
            className="flex-1 bg-black/40 border border-white/10 rounded-lg px-3 h-10 text-sm outline-none focus:border-blue-400/40"
          />
          <PrimaryBtn onClick={() => toast.success("Webhook saved")}>Save</PrimaryBtn>
        </div>
      </Card>

      <Card className="p-5 space-y-3">
        <div className="text-sm font-medium">Preferences</div>
        <Toggle label="Auto-payout weekly" value={autopay} onChange={(v) => { setAutopay(v); toast.message(v ? "Auto-payout on" : "Auto-payout off"); }} />
        <Toggle label="Email me on disputes" value={notify} onChange={(v) => { setNotify(v); toast.message(v ? "Notifications on" : "Notifications off"); }} />
      </Card>
    </div>
  );
}

function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center justify-between cursor-pointer">
      <span className="text-sm text-neutral-200">{label}</span>
      <button
        type="button"
        onClick={() => onChange(!value)}
        className={classNames(
          "w-10 h-6 rounded-full p-0.5 transition-colors",
          value ? "bg-blue-500" : "bg-white/10",
        )}
      >
        <motion.span
          layout
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className={classNames("block w-5 h-5 rounded-full bg-white", value ? "ml-4" : "ml-0")}
        />
      </button>
    </label>
  );
}

/* ---------------- Dialogs ---------------- */

function ShellDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
}: {
  open: boolean;
  onOpenChange: (b: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#0F0D0F] border-white/10 text-neutral-100 outline outline-[1.30px] outline-white/5 rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-medium tracking-tight">{title}</DialogTitle>
          {description && <DialogDescription className="text-neutral-400">{description}</DialogDescription>}
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}

function RegisterRobotDialog({
  open,
  onOpenChange,
  onCreate,
}: {
  open: boolean;
  onOpenChange: (b: boolean) => void;
  onCreate: (name: string, region: string) => void;
}) {
  const [name, setName] = useState("");
  const [region, setRegion] = useState("us-west");
  useEffect(() => { if (open) { setName(""); setRegion("us-west"); } }, [open]);
  return (
    <ShellDialog open={open} onOpenChange={onOpenChange} title="Register a new robot" description="Mint an on-chain identity and enable pay/access/proof modules.">
      <div className="space-y-3">
        <Field label="Robot name">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Arm-Echo"
            className="w-full bg-black/40 border border-white/10 rounded-lg px-3 h-10 text-sm outline-none focus:border-blue-400/40"
          />
        </Field>
        <Field label="Region">
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-lg px-3 h-10 text-sm outline-none focus:border-blue-400/40"
          >
            <option value="us-west">us-west</option>
            <option value="us-east">us-east</option>
            <option value="eu-central">eu-central</option>
            <option value="ap-south">ap-south</option>
          </select>
        </Field>
        <Field label="Modules">
          <div className="flex flex-wrap gap-2">
            {["pay", "access", "proof"].map((m) => (
              <span key={m} className="px-2.5 py-1 rounded-full text-xs bg-blue-500/15 text-blue-300 border border-blue-400/30">{m}</span>
            ))}
          </div>
        </Field>
      </div>
      <DialogFooter>
        <GhostBtn onClick={() => onOpenChange(false)}>Cancel</GhostBtn>
        <PrimaryBtn
          onClick={() => {
            if (!name.trim()) { toast.error("Name is required"); return; }
            onCreate(name.trim(), region);
            onOpenChange(false);
          }}
        >
          <Plus className="w-4 h-4" /> Register
        </PrimaryBtn>
      </DialogFooter>
    </ShellDialog>
  );
}

function PayoutDialog({
  open,
  onOpenChange,
  balance,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (b: boolean) => void;
  balance: number;
  onConfirm: (amt: number) => void;
}) {
  const [amt, setAmt] = useState("");
  useEffect(() => { if (open) setAmt(""); }, [open]);
  const n = parseFloat(amt || "0");
  return (
    <ShellDialog open={open} onOpenChange={onOpenChange} title="Withdraw to operator wallet" description={`Available: $${balance.toFixed(2)} · settles in one Solana block.`}>
      <div className="space-y-3">
        <Field label="Amount (USDC)">
          <div className="flex">
            <input
              value={amt}
              onChange={(e) => setAmt(e.target.value.replace(/[^0-9.]/g, ""))}
              placeholder="0.00"
              className="flex-1 bg-black/40 border border-white/10 rounded-l-lg px-3 h-10 text-sm outline-none focus:border-blue-400/40"
            />
            <button
              onClick={() => setAmt(balance.toFixed(2))}
              className="px-3 h-10 text-xs bg-white/5 border border-l-0 border-white/10 rounded-r-lg hover:bg-white/10"
            >
              Max
            </button>
          </div>
        </Field>
      </div>
      <DialogFooter>
        <GhostBtn onClick={() => onOpenChange(false)}>Cancel</GhostBtn>
        <PrimaryBtn
          onClick={() => {
            if (!n || n <= 0) { toast.error("Enter an amount"); return; }
            if (n > balance) { toast.error("Exceeds balance"); return; }
            onConfirm(n);
            onOpenChange(false);
          }}
        >
          Confirm payout
        </PrimaryBtn>
      </DialogFooter>
    </ShellDialog>
  );
}

function ApiKeyDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (b: boolean) => void }) {
  const [shown, setShown] = useState(false);
  const key = "rl_live_8sJq4Lp9oNm1Akq7Tt4kVcM2xJ";
  useEffect(() => { if (!open) setShown(false); }, [open]);
  return (
    <ShellDialog open={open} onOpenChange={onOpenChange} title="API key" description="Treat this key like a password. Rotate if leaked.">
      <div className="flex items-center gap-2 bg-black/40 border border-white/10 rounded-lg px-3 h-11">
        <Key className="w-4 h-4 text-blue-300" />
        <code className="text-xs flex-1 font-mono">{shown ? key : "•".repeat(key.length)}</code>
        <button onClick={() => setShown((s) => !s)} className="text-xs text-neutral-400 hover:text-white">
          {shown ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
      <DialogFooter>
        <GhostBtn onClick={() => { toast.success("New key issued"); onOpenChange(false); }}>Rotate</GhostBtn>
        <PrimaryBtn onClick={() => { navigator.clipboard?.writeText(key); toast.success("Key copied"); }}>
          <Copy className="w-4 h-4" /> Copy key
        </PrimaryBtn>
      </DialogFooter>
    </ShellDialog>
  );
}

function ConfirmDialog({
  open, onOpenChange, title, description, confirmLabel, onConfirm, icon,
}: {
  open: boolean;
  onOpenChange: (b: boolean) => void;
  title: string;
  description?: string;
  confirmLabel: string;
  onConfirm: () => void;
  icon?: ReactNode;
}) {
  return (
    <ShellDialog open={open} onOpenChange={onOpenChange} title={title} description={description}>
      <DialogFooter>
        <GhostBtn onClick={() => onOpenChange(false)}>Cancel</GhostBtn>
        <PrimaryBtn onClick={() => { onConfirm(); onOpenChange(false); }}>
          {icon} {confirmLabel}
        </PrimaryBtn>
      </DialogFooter>
    </ShellDialog>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wider text-neutral-400 mb-1.5">{label}</div>
      {children}
    </div>
  );
}
