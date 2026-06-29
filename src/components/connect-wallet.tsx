import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, ExternalLink, LogOut, Wallet } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PhantomIcon, SolflareIcon } from "./wallet-icons";

type WalletName = "phantom" | "solflare";

type SolanaLikeProvider = {
  isPhantom?: boolean;
  isSolflare?: boolean;
  publicKey?: { toString(): string } | null;
  connect: (opts?: { onlyIfTrusted?: boolean }) => Promise<{ publicKey: { toString(): string } }>;
  disconnect: () => Promise<void>;
  on?: (event: string, cb: (...args: unknown[]) => void) => void;
  off?: (event: string, cb: (...args: unknown[]) => void) => void;
};

declare global {
  interface Window {
    phantom?: { solana?: SolanaLikeProvider };
    solana?: SolanaLikeProvider;
    solflare?: SolanaLikeProvider;
  }
}

function getProvider(name: WalletName): SolanaLikeProvider | null {
  if (typeof window === "undefined") return null;
  if (name === "phantom") {
    const p = window.phantom?.solana ?? window.solana;
    return p?.isPhantom ? p : null;
  }
  const s = window.solflare;
  return s?.isSolflare ? s : null;
}

const INSTALL_URLS: Record<WalletName, string> = {
  phantom: "https://phantom.app/download",
  solflare: "https://solflare.com/download",
};

const STORAGE_KEY = "relayr:wallet";

type Connected = { name: WalletName; address: string };

function readStored(): Connected | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Connected) : null;
  } catch {
    return null;
  }
}

export function useWallet() {
  const [connected, setConnected] = useState<Connected | null>(null);

  useEffect(() => {
    const stored = readStored();
    if (!stored) return;
    const provider = getProvider(stored.name);
    if (!provider) return;
    provider
      .connect({ onlyIfTrusted: true })
      .then((res) => {
        setConnected({ name: stored.name, address: res.publicKey.toString() });
      })
      .catch(() => {
        window.localStorage.removeItem(STORAGE_KEY);
      });
  }, []);

  const connect = useCallback(async (name: WalletName) => {
    const provider = getProvider(name);
    if (!provider) {
      window.open(INSTALL_URLS[name], "_blank", "noopener,noreferrer");
      toast.error(`${name === "phantom" ? "Phantom" : "Solflare"} not detected`, {
        description: "Install the wallet extension and try again.",
      });
      return null;
    }
    try {
      const res = await provider.connect();
      const address = res.publicKey.toString();
      const next: Connected = { name, address };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setConnected(next);
      toast.success(`${name === "phantom" ? "Phantom" : "Solflare"} connected`, {
        description: address.slice(0, 4) + "…" + address.slice(-4),
      });
      return next;
    } catch (e) {
      toast.error("Connection cancelled");
      return null;
    }
  }, []);

  const disconnect = useCallback(async () => {
    if (!connected) return;
    const provider = getProvider(connected.name);
    try { await provider?.disconnect(); } catch { /* noop */ }
    window.localStorage.removeItem(STORAGE_KEY);
    setConnected(null);
    toast.message("Wallet disconnected");
  }, [connected]);

  return { connected, connect, disconnect };
}

function shortAddr(a: string) {
  return a.slice(0, 4) + "…" + a.slice(-4);
}

export function ConnectWalletButton({ className }: { className?: string }) {
  const { connected, connect, disconnect } = useWallet();
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState<WalletName | null>(null);

  const handleConnect = async (name: WalletName) => {
    setPending(name);
    const res = await connect(name);
    setPending(null);
    if (res) setOpen(false);
  };

  const Icon = connected?.name === "solflare" ? SolflareIcon : PhantomIcon;

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={
          (connected
            ? "bg-white/5 hover:bg-white/10 border-white/10 text-neutral-100"
            : "bg-blue-500 hover:bg-blue-600 border-blue-500 text-white") +
          " inline-flex items-center gap-2 h-9 px-3 rounded-lg border text-sm font-medium transition-colors " +
          (className ?? "")
        }
      >
        {connected ? (
          <>
            <Icon size={16} className="rounded" />
            <span className="font-mono text-xs">{shortAddr(connected.address)}</span>
          </>
        ) : (
          <>
            <Wallet className="w-4 h-4" />
            <span className="hidden sm:inline">Connect wallet</span>
          </>
        )}
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-[#0F0D0F] border-white/10 outline outline-[1.30px] outline-white/5 rounded-2xl text-neutral-100 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-medium tracking-tight">
              {connected ? "Wallet connected" : "Connect a Solana wallet"}
            </DialogTitle>
            <DialogDescription className="text-neutral-400">
              {connected
                ? "Manage your operator wallet — payouts and proof signatures will use this address."
                : "Choose a wallet to sign in. RELAYR is non-custodial; you stay in control of your keys."}
            </DialogDescription>
          </DialogHeader>

          {connected ? (
            <ConnectedPane
              address={connected.address}
              icon={<Icon size={28} className="rounded-lg" />}
              name={connected.name}
              onDisconnect={async () => {
                await disconnect();
                setOpen(false);
              }}
            />
          ) : (
            <div className="space-y-2 pt-1">
              <WalletRow
                label="Phantom"
                detail="Detected in your browser"
                icon={<PhantomIcon size={36} className="rounded-xl" />}
                pending={pending === "phantom"}
                installed={typeof window !== "undefined" && !!getProvider("phantom")}
                onClick={() => handleConnect("phantom")}
                delay={0.05}
              />
              <WalletRow
                label="Solflare"
                detail="Detected in your browser"
                icon={<SolflareIcon size={36} className="rounded-xl" />}
                pending={pending === "solflare"}
                installed={typeof window !== "undefined" && !!getProvider("solflare")}
                onClick={() => handleConnect("solflare")}
                delay={0.12}
              />
              <p className="text-[11px] text-neutral-500 pt-3 leading-relaxed">
                By connecting you agree to RELAYR's terms. We never request transaction
                signing without explicit confirmation in your wallet.
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

function WalletRow({
  label, detail, icon, pending, installed, onClick, delay,
}: {
  label: string;
  detail: string;
  icon: React.ReactNode;
  pending: boolean;
  installed: boolean;
  onClick: () => void;
  delay: number;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClick}
      disabled={pending}
      className="w-full flex items-center gap-4 p-3 rounded-xl bg-black/40 border border-white/10 hover:border-blue-400/40 hover:bg-white/[0.04] transition-colors text-left disabled:opacity-60"
    >
      {icon}
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium">{label}</div>
        <div className="text-xs text-neutral-400">
          {pending ? "Waiting for approval…" : installed ? detail : "Not installed — opens download"}
        </div>
      </div>
      {installed ? (
        <span className="text-[10px] uppercase tracking-wider text-emerald-300 bg-emerald-500/10 border border-emerald-400/30 rounded-full px-2 py-0.5">
          Installed
        </span>
      ) : (
        <ExternalLink className="w-4 h-4 text-neutral-500" />
      )}
    </motion.button>
  );
}

function ConnectedPane({
  address, icon, name, onDisconnect,
}: {
  address: string;
  icon: React.ReactNode;
  name: WalletName;
  onDisconnect: () => void;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="space-y-4 pt-1">
      <div className="flex items-center gap-3 p-3 rounded-xl bg-black/40 border border-white/10">
        {icon}
        <div className="flex-1 min-w-0">
          <div className="text-xs uppercase tracking-wider text-neutral-400">{name}</div>
          <div className="font-mono text-sm truncate">{address}</div>
        </div>
        <button
          onClick={() => {
            navigator.clipboard?.writeText(address);
            setCopied(true);
            setTimeout(() => setCopied(false), 1400);
          }}
          className="w-9 h-9 grid place-items-center rounded-lg bg-white/5 hover:bg-white/10 border border-white/10"
          aria-label="Copy address"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <a
          href={`https://solscan.io/account/${address}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 h-10 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-sm"
        >
          <ExternalLink className="w-4 h-4" /> View on Solscan
        </a>
        <button
          onClick={onDisconnect}
          className="inline-flex items-center justify-center gap-2 h-10 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-400/30 text-rose-200 text-sm"
        >
          <LogOut className="w-4 h-4" /> Disconnect
        </button>
      </div>
    </div>
  );
}
