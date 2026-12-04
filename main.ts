// Bitcoin Prediction Price Tomorrow — make.fun entry (Node, stdlib only).
// Writes one forecast of at most 280 characters to /output/entry.txt.
// The call: $53,250 BTC/USD at the close of 6 December 2026 — the close of the
// day after entries close (entries close 5 Dec, 14:20 UTC per the kit).
// Anchors (checked 4 Dec 2026, Finnhub/Binance BTC/USDT): closes $59,696 on
// 1 Dec and $51,956 on 3 Dec; 4 Dec intraday low $50,111, spot ~$50,406 at
// 08:25 UTC (-10.5% on the day); on-chain realized price $52,884; spot ETF
// outflows still running after November's -23.1% close. The draft figure from
// the earlier market check was $53,250 for the 6 Dec close; the rules confirm
// the target day (close of the day after entries close = 6 Dec), so the draft
// number stands: it prices a capitulation snap-back that reclaims the realized
// price and holds just above it, not a trend reversal. This is a competition
// forecast, not financial advice.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const forecast =
  "$53,250 BTC/USD, close of 6 Dec 2026. BTC flushed from $59,696 (1 Dec) to a $50,111 low (4 Dec) on relentless ETF outflows; capitulation wicks usually snap back toward the $52,884 realized price, and this call sits just above it. A close below $50,000 voids it.";

if ([...forecast].length > 280) throw new Error('forecast exceeds 280 characters');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), forecast, 'utf8');
console.log(forecast);
