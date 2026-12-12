// Deterministic scam-risk scoring for Telegram Mini App inputs.
// No verdict ever says "safe" — only "no known reports" (MiniBazaar rule).
const PATTERNS = [
  { re: /seed phrase|recovery phrase|mnemonic/i, label: "Asks for seed/recovery phrase", pts: 50 },
  { re: /private key/i, label: "Asks for private key", pts: 50 },
  { re: /guaranteed (profit|return)|100x|double your/i, label: "Guaranteed-profit claim", pts: 30 },
  { re: /connect wallet.*(claim|airdrop|reward)/i, label: "Wallet-connect claim bait", pts: 25 },
  { re: /t\.me\/[a-z0-9_]*(official|support|admin)[a-z0-9_]*/i, label: "Impersonation-style handle", pts: 15 },
  { re: /bit\.ly|tinyurl|t\.co\//i, label: "Shortened link hides destination", pts: 10 },
];
export function scoreInput(raw = "") {
  const text = String(raw).trim();
  const factors = PATTERNS.filter(p => p.re.test(text)).map(p => ({ label: p.label, pts: p.pts }));
  const isWallet = /^(0x[a-fA-F0-9]{40}|[1-9A-HJ-NP-Za-km-z]{32,44}|UQ[A-Za-z0-9_-]{46})$/.test(text);
  const isBot = /^@?[a-zA-Z][a-zA-Z0-9_]{4,31}bot$/i.test(text) || /t\.me\/[a-zA-Z0-9_]+/.test(text);
  if (isWallet) factors.push({ label: "Wallet address — verify on-chain history before sending", pts: 5 });
  const score = Math.min(100, factors.reduce((s, f) => s + f.pts, 0));
  const verdict = score >= 50 ? "confirmed-risk" : score > 0 ? "risk-indicators" : "no-known-reports";
  return { input: text, kind: isWallet ? "wallet" : isBot ? "bot/link" : "message", score, verdict, factors };
}
