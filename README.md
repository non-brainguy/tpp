# TPP Markets — free charts, scanner, backtests and alerts

Runs the Trend Pullback Pro rules (same as the TradingView script, including Gold mode) on live data for crypto, gold, silver and stocks. Works in any browser and installs on a phone like an app. No server, no account and no cost, and no limit on how many markets it scans.

## Put it online (one time, about 5 minutes, free)

1. Sign in at github.com and create a new **public** repository, for example `tpp`.
2. Click **Add file → Upload files** and drag in all 4 files: `index.html`, `manifest.json`, `sw.js`, `icon.svg`. Click **Commit changes**.
3. Open **Settings → Pages**. Under *Branch*, choose `main` and `/ (root)`, then **Save**.
4. After 1–2 minutes the app is live at `https://YOUR-USERNAME.github.io/tpp/`.

To update later, upload the new files to the same repository. They replace the old ones.

## Install on your phone

- **iPhone (Safari):** open the link → Share → **Add to Home Screen**.
- **Android (Chrome):** open the link → ⋮ menu → **Install app** (or *Add to Home screen*).
- **Desktop (Chrome/Edge):** the install icon at the right of the address bar.

## Markets (pre-selected = tested profitable on 4H)

- **Metals (buys only):**
  - **Gold — "Gold system":** three buy setups running side by side on 4H, each risking your normal % per trade (up to 3 trades open at once):
    - **TPP:** pullback to the 20 EMA in an uptrend. Stop 2.5× ATR, trail 5× ATR, previous-high target.
    - **Cross:** 20 EMA crosses above the 50 EMA while price is above the 200 EMA. Stop 3× ATR, exit when the 20 EMA falls back under the 50.
    - **Dip50:** price dips to the 50 EMA in an uptrend and closes back above it. Stop 2.5× ATR, breakeven at 1R, trail 5× ATR.
    - Tested on gold 4H, June 2021 – Dec 2026 (PAXG): about 44 trades a year, profit factor 2.48, profitable in all three thirds of the period. SELLs on gold lost money in the same test, so they are off.
  - **Silver:** TPP, buys only.
- **Crypto (buys and sells; sells can be turned off in ⚙ Settings):** BTC, ETH, BNB, SOL, LINK, DOGE, ADA, DOT, ATOM.
- **Stocks (buys only):** NVDA, AAPL, MSFT, GOOGL, TSLA, NFLX, LLY, ORCL.
- **Optional, in ⚙ Settings:** AVAX, NEAR, UNI, TRX, SUI, PEPE, AMZN, META, COIN, MSTR, HOOD. XRP and LTC lost money in testing (marked ⚠).
- **Your own:** add any Binance coin (`AVAXUSDT`) or Bybit contract (`bybit:METAUSDT`).

That's about 19 markets, roughly **1–1.5 signals a day** on 4H.

## Using it

- **Scanner:** every selected market, grouped, with the best ones first.
  - **BUY/SELL now:** signal on the candle that just closed. Enter near the current price.
  - **BUY · 2 bars ago:** a recent signal. Only take it if price is still close to the entry.
  - **In long / In short:** the strategy is already in a trade. The stop column is the current trailing stop.
  - **Setup ↑ / ↓:** trend is right, waiting for a pullback.
- **Chart:** BUY/SELL arrows, red dotted stop line, green dotted target line, results of past trades (🎯 = closed at target).
- **Trade tab:** position size for your account, the stop, the target, the breakeven level and the add-on level.
- **Signals in the last 7 days** (under the scanner): every signal across your markets and how it ended, so you can see how often signals come and how they did.
- **Backtest tab:** all available history for the market, including costs.
- **🔔 Alerts:** sound and notification on new signals **while the app is open**. 4H candles close at 03:00, 07:00, 11:00, 15:00, 19:00 and 23:00 Istanbul time.

## Where the data comes from

- **Crypto:** Binance, with history from 2017+.
- **Gold, silver, stocks:** Bybit's public market data. These are 24/7 contracts that track the real price.
  - History so far: gold and silver since March 2026, stocks since about April 2026. Backtests on these are short, so treat them as a rough check. The longer gold test (2021–2026, on PAXG) is what Gold mode is based on.
  - Prices can differ slightly from your broker's, and stock contracts also move on weekends. A signal here can therefore occasionally differ from TradingView's.

Charts by TradingView Lightweight Charts™ (Apache-2.0). This is not financial advice. Past results don't guarantee future ones.

## BTC system (Dec 2026)
BTC uses its own two setups instead of TPP (TPP was weak on BTC):
- **Breakout 20** — close above the last 20 candles' high (above the 200 EMA) = BUY; below the 20-candle low (under the 200 EMA) = SELL. Stop 2× ATR, exit on a close past the 10-candle low/high.
- **EMA cross** — 20 EMA crosses the 50 on the side of the 200 EMA. Stop 3× ATR, exit on the cross back.
Sells follow the "Shorts" setting. Test (BTC 4H, Jun 2018 – Dec 2026, 0.1% cost): both directions 69 trades/yr, PF 2.07; buys only 34/yr, PF 2.76. Last 12 months weaker (PF 1.59 / 1.73).

## Silver
Silver keeps TPP with buys only. Only ~10 months of silver futures data exist, and over that period no buy strategy made money (silver fell from 84 to 46), so no new setup was added.

## Crypto systems (Dec 2026)
Every coin was tested on 4H since 2018 (or since it listed), 0.1% cost per side. A setup is used on a coin only if it made money overall (PF ≥ 1.5) and in each third of the test.

| Coin | Setups | Sells | Trades/yr | PF (buys) |
|---|---|---|---|---|
| BTC | Breakout + Cross | yes | 69 | 2.76 |
| ETH | TPP + Breakout + Dip50 | yes | 59 (99 with sells) | 1.97 |
| SOL | Breakout + Cross + Dip50 | no | 53 | 2.37 |
| BNB | TPP + Breakout + Cross + Dip50 | no | 78 | 2.20 |
| DOGE | TPP + Breakout + Dip50 | no | 52 | 2.69 |
| AVAX | Breakout + Dip50 | no | 38 | 2.11 |
| NEAR | Breakout + Cross + Dip50 | no | 51 | 1.81 |
| LINK | all four | no | 76 | 1.65 |
| TRX | TPP + Cross + Dip50 | no | 58 | 1.62 |

Optional (one setup, weaker): ADA, SUI, LTC (Cross), PEPE (Breakout).
No edge, switched off: XRP, DOT, ATOM, UNI.
Stocks: tested on Yahoo data (2 years hourly, 10 years daily, 13 stocks). No edge on 4H (PF 1.0–1.3), and every setup lost money on every stock over the last 12 months. Stocks are off by default (marked ⚠) and can still be switched on in Settings.

## Dec 8 2026 update
- **Journal tab** — every signal is saved on this device with its result; tick "Taken" for trades you really opened; CSV export. Shows the agreed stop rule (after 60 closed signals, PF below 1 → pause and review).
- **Risk per trade default 0.25%** (was 1%). Portfolio test, 9 coins 2021–2026: up to 26 trades open at once; at 1% each the worst drawdown was ~90% of the account, at 0.25% ~22%. Capping the number of open trades instead (max 2/3/4 per direction, one per coin, one per group) lowered return per unit of drawdown, so all signals stay and only the size is smaller.
- Scanner shows how many trades are open now and the total % of the account at risk.
