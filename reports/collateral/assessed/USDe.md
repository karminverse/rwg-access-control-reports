# Trustfall — Access Control Report — USDe (USDe)

| Field | Value |
|---|---|
| Contract | `0x4c9EDD5852cd905f086C759E8383e09bff1E68B3` |
| Token | USDe (USDe) |
| Name | USDe |
| Chain | Ethereum |
| Proxy Status | ✅ No |
| OZ AccessControl | ❌ No |
| Ownable | ✅ Yes |
| Pausable | — |
| ERC-4626 Vault | — |
| Control Surface | — |
| Scan Integrity | ✅ No issues detected |
| Report Date | 2026-12-01 20:18 UTC |

### Surface Summary

| Field | Value |
|---|---:|
| Contracts | 5 |
| Role slots | 21 |
| Privileged Fns | 35 |
| EOA Holders | 25 ⚠️ |
| Critical Roles | 4 ⚠️ |

## Changes Since Last Scan

> Comparing **2026-12-01T19:30:02Z** (block 26537287) → **2026-12-01T20:15:53Z** (block 26537525).

> ✅ No changes to roles, parameters, contracts, or findings.


## 📋 Protocol Context

> *From protocol profile: Ethena / USDe (Stablecoin)*

<details>
<summary><strong>Architecture</strong></summary>

- **Architectural shape:** USDe is owned by a 1 day OZ TimelockController (EthenaTimelockController 0xE8Dc...7c94) whose proposer is the Ethena Safe 5/10 0x3B0A...1862. The same Timelock holds DEFAULT_ADMIN_ROLE and COLLATERAL_MANAGER_ROLE on EthenaMinting V2. Every call through it waits the 1 day delay except the functions on its delay exempt list, which the Safe can execute at once: transferToCustody on EthenaMinting and a setPeer outside this scan. Individual EOAs hold the SUPPLY and PAUSE roles on the minter. Off chain Copper and Ceffu custody remains the main trust surface.
- **Minimal ERC20 stablecoin:** ERC20 + ERC20Burnable + ERC20Permit + Ownable2Step
- NOT a proxy — direct deployment, non-upgradeable bytecode
- NOT pausable — no pause/unpause mechanism on USDe itself
- NO blacklist — USDe has no address restriction or freeze capability (unlike sUSDe/StakedUSDeV2)
- **Single minter pattern:** only one address (stored in `minter` slot) can call mint()
- Owner can reassign minter via setMinter() — this is the critical supply-control function
- renounceOwnership() overridden to always revert — ownership is permanent
- burn/burnFrom are public (ERC20Burnable) — any holder can burn their own tokens
- **Two-step ownership:** transferOwnership() + acceptOwnership() via Ownable2Step
- **Minting flow:** user submits order to EthenaMinting -> MINTER_ROLE holder calls mint() on EthenaMinting -> EthenaMinting calls USDe.mint(to, amount)
- **Related contracts:** EthenaMinting V2 (0xe349...62D3) is the minter; StakedUSDeV2 (0x9D39...3497) is the staking vault

**Referenced material**

- **[DOCS]** [Official USDe documentation](https://docs.ethena.fi/solution-design/usde-stablecoin)
- **[AUDIT]** [Code4rena audit (Oct 2023)](https://code4rena.com/reports/2023-10-ethena)

</details>

<details>
<summary><strong>Function Interaction Paths</strong></summary>

- **`setMinter(newMinter)`** (`owner()`)
  - Replaces the sole address authorized to call mint() — immediately effective
  - Previous minter loses all minting capability with no delay or timelock
  - If set to an EOA, that EOA gains uncapped USDe minting power
  - ⚠️ *This is the highest-impact function on USDe. Owner can redirect minting authority to any address. The owner is a 1 day Timelock and setMinter is not on its delay exempt list, so a call waits one day after the Safe 5/10 queues it. If that Safe is compromised, an attacker can queue setMinter to their own address and mint unlimited USDe once the delay passes.
*
- **`mint(to, amount) via EthenaMinting`** (`minter() — currently EthenaMinting V2`)
  - Creates new USDe tokens, increasing totalSupply
  - EthenaMinting enforces per-block and global mint caps (maxMintPerBlock, globalMaxMintPerBlock)
  - EthenaMinting requires a valid signed order from a MINTER_ROLE holder
  - ⚠️ *USDe.mint() itself has no caps — all rate-limiting is enforced by EthenaMinting. If minter is changed to a contract/EOA without caps, unlimited minting is possible.
*
- **`transferOwnership(newOwner) + acceptOwnership()`** (`owner()`)
  - Two-step transfer: current owner proposes, new owner must accept
  - New owner gains setMinter() and transferOwnership() authority
  - ⚠️ *Two-step pattern mitigates accidental transfer but not compromised multisig scenarios*
- **`GATEKEEPER_ROLE calls disableMintRedeem() on EthenaMinting`** (`GATEKEEPER_ROLE (on EthenaMinting, not on USDe)`)
  - Sets maxMintPerBlock and maxRedeemPerBlock to 0 for all assets on EthenaMinting
  - Effectively pauses USDe minting and redemption through the normal flow
  - USDe contract itself remains fully functional for transfers
  - ⚠️ *Emergency brake lives on EthenaMinting, not USDe. GATEKEEPER can halt minting but cannot freeze transfers or balances. This is the closest thing to a pause for USDe supply operations.
*

</details>

<a id="sec-market-ceilings"></a>
<details open>
<summary><strong>📊 PT-USDe exit price against the FiRM feed</strong> <span class="section-sub">does a PT sale through Ethena's exit order land at or above FiRM's price</span></summary>

> *Ethena sells PT at an entry yield and rests a YT sell order that PT holders exit through: Pendle matches a PT sale against that order and pays USDe. Ethena agreed to keep the exit order at or below 10%. FiRM's feed values each PT at 1 minus 10% a year of the time left, a linear discount, so a sale lands at or above the feed price while the exit yield stays at or under the breakeven yield shown here. The orders are off chain commitments that Ethena can change or cancel at any time.*
>
> *Read at block 26,537,580, 2026-12-01 20:13 UTC. Pendle API read 2026-12-01 20:14 UTC. Tracked in Changes Since: **Exit yield**, **Entry yield**. The other columns are live readings, stored for the weekly checkup and not diffed.*

| Maturity | Exit yield | Breakeven yield | Sale price | Feed price | Headroom | Liquidator margin | Entry yield |
|---|---:|---:|---:|---:|---:|---:|---:|
| **28 Feb 2027** (88 days) | 10.00% | 10.59% | 0.9772 | 0.9758 | +0.13% | +4.14% | 5.25% |
| **31 May 2027** (180 days) | 10.00% | 10.77% | 0.9540 | 0.9506 | +0.35% | +4.36% | 5.50% |
| **31 Aug 2027** (272 days) | 10.00% | 10.93% | 0.9314 | 0.9254 | +0.63% | +4.66% | 5.75% |
| **30 Nov 2027** (363 days) | 10.00% | 11.09% | 0.9095 | 0.9005 | +0.99% | +5.03% | 6.00% |

<details><summary>Reading this table</summary>

- **Exit yield**: Yield of Ethena's YT sell order, the exit for PT holders. Ethena agreed to keep it at or below 10.00%.
- **Breakeven yield**: Exit yield at which a sale lands exactly on the feed price, after Pendle's fee and with USDe at its Chainlink price. The feed discounts linearly, so this sits above 10% and differs by maturity.
- **Sale price**: USDe received per PT sold through Ethena's order now, after Pendle's fee.
- **Feed price**: The PT's price from FiRM's feed switch. FiRM values and liquidates the PT at this price once the market's proposal executes.
- **Headroom**: Sale price in USD (USDe at its Chainlink price) over the feed price, minus 1. Below 0, a sale returns less than FiRM values the PT at.
- **Liquidator margin**: What a liquidator keeps after selling the seized PT through Ethena's order, with USDe at its Chainlink price and the 4% liquidation incentive the proposals set. Below 0, liquidating stops paying.
- **Entry yield**: Yield of Ethena's PT sell order, what a new buyer locks in.
- 🔴 **No exit order**: Ethena has no live YT sell order for this maturity. A sale goes to the thin AMM or waits for maturity.
- 🔴 **Fee not set**: Pendle's fee for this maturity is unset, so every fill reverts.
- 🔴 **Sale below the feed**: A sale through Ethena's order returns less than FiRM's price for the PT.
- 🔴 **Liquidation does not pay**: Selling seized PT returns less than the debt a liquidator repaid.
- ⚠️ **Above the agreed 10%**: Ethena's exit order is above the 10% it agreed to.
- Orders the Pendle API does not list cannot be seen. A listed order counts only after the chain confirms its signature, nonce, expiry and remaining size.
- Liquidator margin assumes the 4% liquidation incentive that proposals 385 to 388 set for these markets, with a 92% collateral factor. The 4% is fixed in this report and is not read from the chain. Until its proposal executes, a market reads the 1% default and has no price feed set.
- A sale pays USDe while FiRM values the PT in USD. Breakeven yield, headroom and liquidator margin price USDe at Chainlink's USDe/USD, the feed the switches use after maturity, so a USDe depeg lowers headroom and margin by the same share.

</details>

</details>

<a id="sec-market-ceilings-2"></a>
<details open>
<summary><strong>📊 PT-USDe exit depth against PT outstanding</strong> <span class="section-sub">how much PT can leave through Ethena's order, against what FiRM and all holders would sell</span></summary>

> *Ethena sizes its exit order to the PT it has sold and resizes it by hand. Depth is what can be sold at the sale price now; beyond it a sale goes to the thin AMM or waits for maturity. FiRM's need is the PT a liquidator would sell to clear all FiRM debt in the market.*
>
> *Read at block 26,537,580, 2026-12-01 20:13 UTC. Pendle API read 2026-12-01 20:14 UTC. Tracked in Changes Since: **Covers FiRM**, **Exit order**. The other columns are live readings, stored for the weekly checkup and not diffed.*

| Maturity | PT sold by Ethena | FiRM needs | Exit depth | Covers FiRM | Covers PT sold | Exit order | Last resize |
|---|---:|---:|---:|---|---:|---|---:|
| **28 Feb 2027** (88 days) | 1.13M | no FiRM debt | 234,575 | yes | 20.7% ◆ | live | 8.1 days |
| **31 May 2027** (180 days) | 622,821 | no FiRM debt | 60,166 | yes | 9.7% ◆ | live | 8.1 days |
| **31 Aug 2027** (272 days) | 178,844 | no FiRM debt | 12,688 | yes | 7.1% ◆ | live | 8.1 days |
| **30 Nov 2027** (363 days) | 4.50M | no FiRM debt | 2.55M | yes | 56.6% ◆ | live | 8.1 days |

*Flags in this table now: ◆ Order smaller than PT sold*

> *Chart in the HTML report: Exit depth as a share of PT sold by Ethena, last 30 days.*

<details><summary>Reading this table</summary>

- **PT sold by Ethena**: PT that Ethena has sold and that is still outstanding (its YT balance minus its PT balance): the supply its exit order is sized against.
- **FiRM needs**: PT a liquidator would sell to clear all FiRM debt in this market: debt times 1.04 for the liquidation incentive, over the feed price.
- **Exit depth**: PT that can be sold at the sale price now: the least of Ethena's router approval, its YT balance and its live verified orders. It reads 0 when Pendle's fee for the maturity is not set, because every fill then reverts.
- **Covers FiRM**: Whether exit depth covers what FiRM needs: yes or no. Yes while FiRM has no debt in the market. During a Pendle API outage only a no is certain, so a yes reads unavailable.
- **Covers PT sold**: Exit depth over the PT Ethena has sold.
- **Exit order**: live; live, expires early (at least one live order lapses more than 1 day before maturity); none; or unavailable when the order could not be read.
- **Last resize**: Time since Ethena last changed its YT approval to the router, fills left out. Unavailable when part of the log range could not be read.
- 🔴 **Fee not set**: Pendle's fee for this maturity is unset, so every fill reverts and depth reads 0.
- 🔴 **Depth short of FiRM**: Ethena's exit order is smaller than the PT FiRM would have to sell.
- 🔴 **No exit order**: Ethena has no live YT sell order for this maturity. A sale goes to the thin AMM or waits for maturity.
- ⚠️ **An exit order expires early**: At least one of Ethena's live exit orders lapses more than 1 day before maturity. Exit depth falls by what that order adds when it lapses; if it is the only order, a sale then goes to the thin AMM or waits for maturity.
- ⚠️ **API unavailable**: The Pendle API, or the on chain check of its orders, could not be read this scan.
- ◆ **On chain only**: The orders could not be read (the Pendle API, or the on chain check of its orders), so depth is Ethena's on chain approval and YT balance only.
- ◆ **Order smaller than PT sold**: Ethena's exit order is smaller than the PT it has sold, so not every holder could exit through it at once. Not a FiRM breach by itself: FiRM's own need is in Covers FiRM.
- Orders the Pendle API does not list cannot be seen. If the API is unavailable, exit depth falls back to Ethena's on chain approval and YT balance.
- FiRM needs assumes the 4% liquidation incentive that proposals 385 to 388 set for these markets. The 4% is fixed in this report and is not read from the chain.

</details>

</details>

<a id="sec-market-ceilings-3"></a>
<details open>
<summary><strong>📊 PT-USDe settlement backing and tripwires</strong> <span class="section-sub">does the SY hold the USDe that a sale or a redemption pays out, and what can change the price or stop a sale</span></summary>

> *A sale through Ethena's order pays SY, and SY redeems for USDe only while the SY holds it. The SY is credit backed: Ethena minted its 50M PT and YT per maturity on credit, without USDe behind them, buyers' USDe stays in the SY, and the gap to par is Ethena's to fund by maturity. The other columns are switches that can change FiRM's price or stop a sale.*
>
> *Read at block 26,537,580, 2026-12-01 20:13 UTC. Tracked in Changes Since: **Backing at feed value**, **SY**, **Feed stage**, **Borrow halt**, **Halt limit**, **Pendle fee**. The other columns are live readings, stored for the weekly checkup and not diffed.*

| Maturity | Backing at feed value | Owed by Ethena at maturity | SY | Feed stage | Borrow halt | Halt limit | Pendle fee |
|---|---:|---:|---|---|---|---:|---:|
| **28 Feb 2027** (88 days) | 101.09% | 15,066 | active | NAV | off | 1.00% | 0.0005% |
| **31 May 2027** (180 days) | 102.33% | 16,793 | active | NAV | off | 1.00% | 0.0005% |
| **31 Aug 2027** (272 days) | 103.46% | 7,456 | active | NAV | off | 1.00% | 0.0006% |
| **30 Nov 2027** (363 days) | 104.60% | 261,499 | active | NAV | off | 1.00% | 0.0006% |

<details><summary>Reading this table</summary>

- **Backing at feed value**: USDe in the SY over the claims of everyone outside Ethena, valued at the feed price (at par after maturity). Below 100%, the SY could not pay those holders out at FiRM's own valuation. It drifts down as the feed price rises toward par unless Ethena adds USDe. Changes Since reports only a crossing of 100%.
- **Owed by Ethena at maturity**: USDe Ethena must add to the SY by maturity so every outside holder redeems at par. Nothing in the contracts makes it do so.
- **SY**: Pendle can pause the SY. A pause blocks every sale and every redemption.
- **Feed stage**: Which price FiRM uses. The RWG guardian Safe can switch the feed at once; after maturity the switch uses the USDe par feed.
- **Borrow halt**: On when the feed switch reports no update time: Chainlink prices USDe more than the halt limit below 1 USD, or that Chainlink price is stale or cannot be read. FiRM then stops new borrowing; liquidations continue.
- **Halt limit**: How far Chainlink's USDe price may fall below 1 USD before borrowing halts. The RWG guardian Safe can change it at once.
- **Pendle fee**: Pendle's fee on a fill for this maturity, as a rate per year. Pendle can raise it to as much as 5% a year; the sale price already includes it. Changes Since reports it to two decimals.
- 🔴 **Short at feed value**: The SY holds less USDe than outside holders' claims are worth at FiRM's price.
- 🔴 **SY paused**: The SY is paused: no PT sale or redemption can settle.
- 🔴 **Fee not set**: Pendle's fee for this maturity is unset, so every fill reverts.
- ⚠️ **Feed off NAV**: The guardian has switched or queued a switch away from the NAV feed.
- ⚠️ **Borrowing halted**: The feed switch reports no update time (a USDe depeg or a stale Chainlink price); new borrowing is blocked.

</details>

</details>

<details>
<summary><strong>Cross-Contract Dependencies</strong></summary>

- **`EthenaMinting_V2`** — `0xe3490297a08d6fC8Da46Edb7B6142E4F461b62D3`
  - *Relation:* Current minter — all USDe supply operations flow through this contract
  - *Roles:*
    - MINTER_ROLE: 20 EOAs authorized to submit mint orders (all EOA, CRITICAL)
    - REDEEMER_ROLE: 20 EOAs authorized to submit redeem orders (all EOA, CRITICAL)
    - GATEKEEPER_ROLE: 4 EOAs — can disable mint/redeem (emergency pause)
    - COLLATERAL_MANAGER_ROLE: the 1 day Timelock 0xE8Dc...7c94; transferToCustody is delay exempt, so the Safe 5/10 executes custody transfers at once
    - DEFAULT_ADMIN_ROLE: the 1 day Timelock 0xE8Dc...7c94, which manages all roles and sets mint and redeem caps after the delay
  - *Note:* EthenaMinting uses a custom AccessControl (not OZ), with single-admin pattern and two-step admin transfer. The 20 MINTER/REDEEMER EOAs are operational bots, not human signers. Per-block caps limit blast radius of individual key compromise.
- **`StakedUSDeV2`** — `0x9D39A5DE30e57443BfF2A8307A4256c8797A3497`
  - *Relation:* Staking vault — users deposit USDe to receive sUSDe
  - *Note:* StakedUSDeV2 has the two-tier blacklist (FULL_RESTRICTED / SOFT_RESTRICTED) that USDe itself lacks. Blacklist risk is on the vault, not the stablecoin. See profiles/StakedUSDeV2.yaml for details.

</details>

## 📑 Table of Contents

1. [Analyst Focus Areas](#analyst-focus-areas)
2. Contracts
   - [USDe ★](#c-0x4c9edd5852cd905f086c759e8383e09bff1e68b3)
   - [EthenaTimelockController](#c-0xe8dc0fab349ea169283c48ccfd09d797e6db7c94)
   - [EthenaMinting](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3)
3. [⚡ Authority Concentration](#-authority-concentration)
4. [⛔ Sanctions Screening](#-sanctions-screening)
5. [EOA Exposure Summary](#eoa-exposure-summary)
6. [✅ Scan Integrity](#scan-integrity)

## Analyst Focus Areas &nbsp;&nbsp;☑ Profile reviewed

> **Observational findings — not risk determinations.** Each item below is a focus point for the Risk Analyst to interpret against collateralization context and the protocol's stated intent. Attention levels (CRITICAL / HIGH / LOW) reflect the scanner's heuristic weight — not a realized risk to FiRM. These observations support future risk assessments; they do not constitute one.

> **48 critical-attention** and **25 high-attention** observation(s) across 5 contract(s).

<details>
<summary><strong>View findings (collapsed — profile reviewed)</strong></summary>


### 🔴 CRITICAL (48)

- 🔴 [**Observed: EOA holds `EXECUTOR_ROLE` on EthenaTimelockController**](#c-0xe8dc0fab349ea169283c48ccfd09d797e6db7c94) — `0x352040dC5F272563A2d6e0eF7ABcd567A7440E8f` (EOA) — single key controls a role whose functions (`execute`, `executeBatch`) may reach inherited [SUPPLY] authority via USDe. Inheritance is a dependency-graph edge — verify these functions actually exercise it before treating it as a confirmed path. Assess custody and intent.

<details>
<summary>🔴 **4 EOA holder(s) of `GATEKEEPER_ROLE` on EthenaMinting** — 4 separate private keys hold `GATEKEEPER_ROLE` on the same contract. Any ONE of them can act alone — the count raises the compromise surface, it does not dilute it. Expand to review each holder's address and assess custody.</summary>

- 🔴 [**Observed: EOA holds `GATEKEEPER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x0F566cC38677239Bed459047065925654b6d5BD9` (EOA) — single key controls [PAUSE, SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `GATEKEEPER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x496011675b197CC136B48BC19D848FE26D3a8996` (EOA) — single key controls [PAUSE, SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `GATEKEEPER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0xAB9110d36B030bAe812CD3BB7B9dE805A64AA7dC` (EOA) — single key controls [PAUSE, SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `GATEKEEPER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0xb6ECaE7413A3E78a3e10f15aFE3066e79566CCA3` (EOA) — single key controls [PAUSE, SUPPLY] capability. Assess custody and intent.

</details>


<details>
<summary>🔴 **20 EOA holder(s) of `REDEEMER_ROLE` on EthenaMinting** — 20 separate private keys hold `REDEEMER_ROLE` on the same contract. Any ONE of them can act alone — the count raises the compromise surface, it does not dilute it. Expand to review each holder's address and assess custody.</summary>

- 🔴 [**Observed: EOA holds `REDEEMER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x03984DDEF40850bB9862Ec09037853630d7b6Ae4` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `REDEEMER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x0B23d23939A1731289EAA04f62BA1dd4Ecdd5c7d` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `REDEEMER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x24bE9948466FEcEB22A9B77b19e404F2119fb962` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `REDEEMER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x4d394F45dFaDef5522759c511702Db97690A5C12` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `REDEEMER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x57093ffEdC2F49Eb3a5A11b63C0f4Ca1B75C5CB7` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `REDEEMER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x57FefB75863cc64fECF11ac99d7A5b60EBE0080f` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `REDEEMER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x64004ae464f49C30a188C34E01B0dC66c8bEb21E` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `REDEEMER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x655a1B0124b39B2d7C7F62a99627a891faD93B7B` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `REDEEMER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x661Ca83074b8Ec630825D4604455325499F951a1` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `REDEEMER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x6F1d2df2ACc5f2dA3167Ad1967b648207cfC63DB` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `REDEEMER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x6FD5ffEe1220b0458c2114d6ce7fB4dE2BC8fEE6` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `REDEEMER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x71C95AAA22696d745E378486b769eE47cA23797c` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `REDEEMER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x7d69817Ea29244504c1A97B66E2C990F25DF7599` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `REDEEMER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x950c886CC6B9d420455985c3D31090AA060e96C8` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `REDEEMER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x9b6889199627f78470EA230cC7Df974239e0a5e5` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `REDEEMER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0xA22C29b20f9Be2C809979Ed606b24Fe5286AC8F2` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `REDEEMER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0xD0899998CCEB5B3df5cdcFaAdd43e53B8e1d553e` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `REDEEMER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0xb229D6dB056750E22499191156Bf4c3654DF3826` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `REDEEMER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0xc3309fDDFC8297c39A38d5D872a37222f98DAd37` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `REDEEMER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0xcD992cFB025014C01EBc2f2311c3F87aA8411d9c` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.

</details>


<details>
<summary>🔴 **20 EOA holder(s) of `MINTER_ROLE` on EthenaMinting** — 20 separate private keys hold `MINTER_ROLE` on the same contract. Any ONE of them can act alone — the count raises the compromise surface, it does not dilute it. Expand to review each holder's address and assess custody.</summary>

- 🔴 [**Observed: EOA holds `MINTER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x03984DDEF40850bB9862Ec09037853630d7b6Ae4` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `MINTER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x0B23d23939A1731289EAA04f62BA1dd4Ecdd5c7d` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `MINTER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x24bE9948466FEcEB22A9B77b19e404F2119fb962` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `MINTER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x4d394F45dFaDef5522759c511702Db97690A5C12` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `MINTER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x57093ffEdC2F49Eb3a5A11b63C0f4Ca1B75C5CB7` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `MINTER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x57FefB75863cc64fECF11ac99d7A5b60EBE0080f` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `MINTER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x64004ae464f49C30a188C34E01B0dC66c8bEb21E` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `MINTER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x655a1B0124b39B2d7C7F62a99627a891faD93B7B` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `MINTER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x661Ca83074b8Ec630825D4604455325499F951a1` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `MINTER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x6F1d2df2ACc5f2dA3167Ad1967b648207cfC63DB` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `MINTER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x6FD5ffEe1220b0458c2114d6ce7fB4dE2BC8fEE6` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `MINTER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x71C95AAA22696d745E378486b769eE47cA23797c` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `MINTER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x7d69817Ea29244504c1A97B66E2C990F25DF7599` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `MINTER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x950c886CC6B9d420455985c3D31090AA060e96C8` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `MINTER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0x9b6889199627f78470EA230cC7Df974239e0a5e5` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `MINTER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0xA22C29b20f9Be2C809979Ed606b24Fe5286AC8F2` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `MINTER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0xD0899998CCEB5B3df5cdcFaAdd43e53B8e1d553e` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `MINTER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0xb229D6dB056750E22499191156Bf4c3654DF3826` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `MINTER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0xc3309fDDFC8297c39A38d5D872a37222f98DAd37` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.
- 🔴 [**Observed: EOA holds `MINTER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `0xcD992cFB025014C01EBc2f2311c3F87aA8411d9c` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.

</details>


### 🟠 HIGH (25)


<details>
<summary>💰 **Observed: 7 role(s) with supply-altering capability** — Supply-altering surface — assess each holder's custody and governance. Expand for all roles (each links to its contract card).</summary>

- 💰 [**`COLLATERAL_MANAGER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — 0xe349...62D3 — held by 0xE8Dc...7c94 — open the role card for holder identities & admin chain.
- 💰 [**`DEFAULT_ADMIN_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — 0xe349...62D3 — held by 0xE8Dc...7c94 — open the role card for holder identities & admin chain.
- 💰 [**`GATEKEEPER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — 0xe349...62D3 — 4 holders — open the role card for holder identities & admin chain.
- 💰 [**`MINTER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — 0xe349...62D3 — 20 holders — open the role card for holder identities & admin chain.
- 💰 [**`REDEEMER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — 0xe349...62D3 — 20 holders — open the role card for holder identities & admin chain.
- 💰 [**`minter()` on USDe**](#c-0x4c9edd5852cd905f086c759e8383e09bff1e68b3) — 0x4c9E...68B3 — held by 0xe349...62D3 — open the role card for holder identities & admin chain.
- 💰 [**`owner()` on USDe**](#c-0x4c9edd5852cd905f086c759e8383e09bff1e68b3) — 0x4c9E...68B3 — held by 0xE8Dc...7c94 — open the role card for holder identities & admin chain.

</details>


<details>
<summary>⏸️ **Observed: 1 role(s) with pause capability** — Pause surface — assess pause-authority governance. Expand for all roles (each links to its contract card).</summary>

- ⏸️ [**`GATEKEEPER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — 0xe349...62D3 — 4 holders — open the role card for holder identities & admin chain.

</details>

- 🔗 [**Observed: supply authority chain on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — Chain: USDe → `minter()` → EthenaMinting. Controlled by: `COLLATERAL_MANAGER_ROLE`, `DEFAULT_ADMIN_ROLE`, `GATEKEEPER_ROLE`. Assess custody — compromise of this chain could affect root token supply.
- 🔗 [**Observed: supply authority chain on EthenaTimelockController**](#c-0xe8dc0fab349ea169283c48ccfd09d797e6db7c94) — Chain: USDe → `owner()` → EthenaTimelockController. Controlled by: `CANCELLER_ROLE`, `EXECUTOR_ROLE`, `PROPOSER_ROLE`. Assess custody — compromise of this chain could affect root token supply.
- 🔗 [**Observed: supply authority chain on GnosisSafe**](#c-0xe8dc0fab349ea169283c48ccfd09d797e6db7c94) — Chain: USDe → `owner()` → GnosisSafe. Controlled by: `Safe Owners (5/10 required)`. Assess custody — compromise of this chain could affect root token supply.

<details>
<summary>🔓 **4 No-Timelock-in-admin-chain supply finding(s) across 2 contract(s)** — Supply-capable roles with no Timelock in the direct admin chain — a supply-altering call can land in one block once the holder's governance threshold is met. Expand to review each role + holder and verify whether it is a real supply path or a transitive getter-pointer edge. FiRM-lens: no analyst-observable buffer between decision and action.</summary>

- ⚠️ [**No Timelock in admin chain: `minter()` on USDe**](#c-0x4c9edd5852cd905f086c759e8383e09bff1e68b3) — `minter()` has SUPPLY capability and is held by: `0xe349...62D3` (Contract). No Timelock contract appears in the direct admin chain — supply-altering calls can land in a single block once the role-holder's governance threshold is met. FiRM-lens: no analyst-observable buffer between decision and action.
- ⚠️ [**No Timelock in admin chain: `GATEKEEPER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `GATEKEEPER_ROLE` has SUPPLY capability and is held by: `0x0F56...5BD9` (EOA), `0x4960...8996` (EOA), `0xAB91...A7dC` (EOA) +1 more. No Timelock contract appears in the direct admin chain — supply-altering calls can land in a single block once the role-holder's governance threshold is met. FiRM-lens: no analyst-observable buffer between decision and action.
- ⚠️ [**No Timelock in admin chain: `REDEEMER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `REDEEMER_ROLE` has SUPPLY capability and is held by: `0x0398...6Ae4` (EOA), `0x0B23...5c7d` (EOA), `0x24bE...b962` (EOA) +17 more. No Timelock contract appears in the direct admin chain — supply-altering calls can land in a single block once the role-holder's governance threshold is met. FiRM-lens: no analyst-observable buffer between decision and action.
- ⚠️ [**No Timelock in admin chain: `MINTER_ROLE` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `MINTER_ROLE` has SUPPLY capability and is held by: `0x0398...6Ae4` (EOA), `0x0B23...5c7d` (EOA), `0x24bE...b962` (EOA) +17 more. No Timelock contract appears in the direct admin chain — supply-altering calls can land in a single block once the role-holder's governance threshold is met. FiRM-lens: no analyst-observable buffer between decision and action.

</details>


<details>
<summary>🔄 **5 volatile parameter(s) observed across 1 contract(s) (≥5 historical changes each)** — Operational tempo signal — high-velocity setters indicate active governance maintenance, oracle keepers, or routinely-tuned risk parameters. Expand to review each parameter's change count and current value; assess against the protocol's stated intent.</summary>

- 🔄 [**Observed: volatile parameter `globalConfig.globalMaxRedeemPerBlock` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `setGlobalMaxRedeemPerBlock(uint128 _globalMaxRedeemPerBlock)` changed 5 times. Current value: `20000000000000000000000000 (20,000,000.000000e18)`. Assess change pattern.
- 🔄 [**Observed: volatile parameter `tokenConfig.maxMintPerBlock` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `setMaxMintPerBlock(uint128 _maxMintPerBlock, address asset)` changed 15 times. Current value: 9 markets · highest 50M ×7 · 2M ×1 · 0 ×1 (retired/unfunded) — full per-key breakdown in the Permissioned Parameters table on EthenaMinting. Assess change pattern.
- 🔄 [**Observed: volatile parameter `tokenConfig.maxRedeemPerBlock` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `setMaxRedeemPerBlock(uint128 _maxRedeemPerBlock, address asset)` changed 15 times. Current value: 9 markets · highest 20M ×7 · 2M ×1 · 0 ×1 (retired/unfunded) — full per-key breakdown in the Permissioned Parameters table on EthenaMinting. Assess change pattern.
- 🔄 [**Observed: volatile parameter `removeSupportedAsset` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `removeSupportedAsset(address asset)` changed 6 times. Current value: ``. Assess change pattern.
- 🔄 [**Observed: volatile parameter `addSupportedAsset` on EthenaMinting**](#c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3) — `addSupportedAsset(address asset, TokenConfig memory _tokenConfig)` changed 6 times. Current value: ``. Assess change pattern.

</details>

- 🟠 [**Observed: functions skip the timelock delay on EthenaTimelockController**](#c-0xe8dc0fab349ea169283c48ccfd09d797e6db7c94) — `WHITELISTED_EXECUTOR_ROLE` (Safe 5/10 `0x3B0A...1862`) can make the timelock call, through `executeWhitelisted` / `executeWhitelistedBatch`, at once and with any arguments: `setPeer` on `0x5d3a...ef34`, outside this scan, which the timelock owns and which holds this scan's USDe; `transferToCustody` on EthenaMinting. Every other call, any change to this list and any grant of the role still waits the 1d delay. FiRM-lens: no analyst-observable buffer between decision and action for these functions.

</details>


> **Standard review checklist:** Verify role-holder identities, timelock delays, multisig quorum and signers, upgrade-path custody, and parameter bounds against current protocol spec — regardless of findings above.

## Attention Legend

> Attention levels indicate how prominently a signal should feature in the analyst's review — not the realized risk to FiRM.

| Icon | Attention | Meaning |
|---|---|---|
| 🔴 | CRITICAL | EOA private key, unknown upgrader, or unprotected upgrade path — verify immediately |
| 🟠 | HIGH | Unrecognised contract or elevated privilege pattern — requires investigation |
| 🟢 | LOW | Standard custodial pattern — Gnosis Safe, TimelockController, ERC-4626 vault, OZ Governor, Aragon Agent |
| 🔵 | DISCREPANCY | Storage and event history disagree — investigate for data integrity |

---
<a id="c-0x4c9edd5852cd905f086c759e8383e09bff1e68b3"></a>
## USDe `0x4c9EDD5852cd905f086C759E8383e09bff1E68B3`

✅ **Two-step admin transfer:** `OZ Ownable2Step` — prevents accidental hand-off (request → accept flow).

### 🟠 `minter()`

**Privileged write functions:**  
**Capabilities:** 💰 **SUPPLY**
- `mint(address to, uint256 amount)` — (auto) Create new tokens, increasing total supply `[SUPPLY]`

**Members (1):**

| Address | Name / Type | Risk | Granted | Source | Details |
|---|---|---|---|---|---|
| `0xe3490297a08d6fC8Da46Edb7B6142E4F461b62D3` | EthenaMinting | 🟠 HIGH | — | Storage+Events |  |

### 🟢 `owner()`

**Privileged write functions:**  
**Capabilities:** ⚙️ **CONFIG** 💰 **SUPPLY**
- `setMinter(address newMinter)` — (auto) Set the address authorized to mint tokens `[SUPPLY]`
- `transferOwnership(address newOwner)` — Starts the ownership transfer of the contract to a new account. Replaces the pending transfer if there is one. Can only be called by the current owner.
- `acceptOwnership()` — Second step of `OZ Ownable2Step` — callable by the pending holder set via `transferOwnership`, not by the current role. Included here to surface the full transfer handoff. `[CONFIG]`

**Members (1):**

| Address | Name / Type | Risk | Granted | Source | Details |
|---|---|---|---|---|---|
| `0xE8Dc0Fab349EA169283C48Ccfd09d797E6DB7c94` | TimelockController (1d) | 🟢 LOW | — | Storage+Events | 1d delay (⚠ changed 1x) |


**Delay history for `TimelockController (1d)` (0xE8Dc...7c94):** 1d → 1d

### 🟢 `pendingOwner()`


**Members (1):**

| Address | Name / Type | Risk | Granted | Source | Details |
|---|---|---|---|---|---|
| `0xE8Dc0Fab349EA169283C48Ccfd09d797E6DB7c94` | TimelockController (1d) | 🟢 LOW | — | Events only | 1d delay (⚠ changed 1x) |


**Delay history for `TimelockController (1d)` (0xE8Dc...7c94):** 1d → 1d

#### 🔧 Permissioned Parameters

**`minter`**

| Field | Value |
|---|---|
| Current Value | `0xe3490297a08d6fC8Da46Edb7B6142E4F461b62D3` |
| Setter | `setMinter(address newMinter)` |
| Gated by | `owner()` |
| Tags | `SUPPLY` |
| Last changed | 2024-07-08 |
| Changed by | `0x3B0A...1862` (Gnosis Safe 5/10) |
| Total changes | 2 |

**Recent changes:**

| # | Value | Set By | Date |
|---|---|---|---|
| 1 | `newMinter=0xe3490297a08d6fC8Da46Edb7B6142E4F461b62D3` | `0x3B0A...1862` (Gnosis Safe 5/10) | 2024-07-08 |
| 2 | `0x2CC440b721d2CaFd6D64908D6d8C4aCC57F8Afc3` | `0x2CC4...Afc3` | 2023-11-15 |

#### 💰 Supply Actions

_Mint / redeem / burn call tracking — last 5 calls per function, total counts preserved._

**`mint`** *(per-asset)* ❄️ **DORMANT** 🔴 **SILENT** *(no event)*

> 🔴 **Silent setter** — no change event emitted. History reconstructed from calldata (txlist, Safe, Timelock, Governor); pre-governance eras may be missing.

> This parameter has never been changed since deployment.

| Field | Value |
|---|---|
| Setter | `mint(address to, uint256 amount)` |
| Gated by | `minter()` |
| Tags | `SUPPLY` |
| Last called | — |
| Called by | — |
| Total calls | 0 ❄️ |

---
<a id="c-0xe8dc0fab349ea169283c48ccfd09d797e6db7c94"></a>
## > EthenaTimelockController `0xE8Dc0Fab349EA169283C48Ccfd09d797E6DB7c94`

> > 💰 **Inherited supply authority** — holds `owner()` on **USDe**. Access controls on this contract gate root token supply.

### > 🟢 `DEFAULT_ADMIN_ROLE`

> **Hash:** `0x0000000000000000000000000000000000000000000000000000000000000000`  
> **Managed by:** `DEFAULT_ADMIN_ROLE`  

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xE8Dc0Fab349EA169283C48Ccfd09d797E6DB7c94` | TimelockController (1d) | 🟢 LOW | 2026-06-12 | Events only · hasRole ✓ | 1d delay (⚠ changed 1x) |


> **Delay history for `TimelockController (1d)` (0xE8Dc...7c94):** 1d → 1d

### > 🟢 `CANCELLER_ROLE`

> **Hash:** `0xfd643c72710c63c0180259aba6b2d05451e3591a24e58b62239378085726f783`  
> **Managed by:** `DEFAULT_ADMIN_ROLE`  
> **Privileged write functions:**
> - `cancel(bytes32 id)` — Cancel an operation. Requirements:

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x3B0AAf6e6fCd4a7cEEf8c92C32DFeA9E64dC1862` | Gnosis Safe 5/10 | 🟢 LOW | 2026-06-12 | Events only · hasRole ✓ | 5/10 signers |

> **Signers of `Gnosis Safe 5/10` (0x3B0A...1862):**

> | Signer | Type | Owner Since | Notes |
> |---|---|---|---|
> | `0x66096e581863EC2682e4E317Da41B80510a274F6` | EOA | 2026-06-03 | EOA |
> | `0x18d32B1AB042b5E9a3430e77fDE8B4783A019234` | EOA | 2025-04-29 | EOA |
> | `0xb93C042c688F1Cf038bab03C4F832F2630Bb7d8F` | EOA | 2025-04-11 | EOA |
> | `0x66892C66711B2640360C3123E6C23C0cFa50550F` | EOA | 2024-04-04 | EOA |
> | `0xE3F95F2e1aDEC092337FB5D93C1fE87558658b11` | EOA | 2024-04-04 | EOA |
> | `0x99682F56F4ccCF61BD7e449924f2f62D395e1E45` | EOA | 2024-02-21 | EOA |
> | `0x980742eDEA6b0df3566C19Ff4945c57E95449a13` | EOA | 2025-10-15 | EOA |
> | `0x54D0D64f7326b128959bf37Ed7B5f2510656a471` | EOA | 2023-11-20 | EOA |
> | `0xE987E14b2E204fdf5827a3cFCa7D476E8Df6a99E` | EOA | 2023-11-15 | EOA |
> | `0xe5cA87dA3A209aD85FdcbB515e1bD92644e9E1A6` | EOA | 2023-11-15 | EOA |

> **Quorum history:**
>   - 2023-11-14: 🔴 decreased 5 → 2
>   - 2023-11-20: 🟢 increased 2 → 3
>   - 2023-11-20: 🟢 increased 3 → 4
>   - 2024-01-17: 🟢 increased 4 → 5

### > 🔴 `EXECUTOR_ROLE`

> **Hash:** `0xd8aa0f3194971a2a116679f7c2090f6939c8d4e01a2a8d7e41d55e5351469e63`  
> **Managed by:** `DEFAULT_ADMIN_ROLE`  
> **Privileged write functions:**
> - `execute(address target, uint256 value, bytes calldata payload, bytes32 predecessor, bytes32 salt)` — Executes a function, bypassing the timelock if it's whitelisted. /
> - `executeBatch(address[] calldata targets, uint256[] calldata values, bytes[] calldata payloads, bytes32 predecessor, bytes32 salt)` — Executes a batch of whitelisted functions. /

> **Members (3):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x352040dC5F272563A2d6e0eF7ABcd567A7440E8f` | EOA | 🔴 CRITICAL | 2026-06-12 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x3B0AAf6e6fCd4a7cEEf8c92C32DFeA9E64dC1862` | Gnosis Safe 5/10 | 🟢 LOW | 2026-06-12 | Events only · hasRole ✓ | 5/10 signers |
> | `0xA07591b02fBD07d03df21ED9a574F058Bf45C344` | Gnosis Safe 3/6 | 🟢 LOW | 2026-06-12 | Events only · hasRole ✓ | 3/6 signers |

> **Signers of `Gnosis Safe 5/10` (0x3B0A...1862):**

> | Signer | Type | Owner Since | Notes |
> |---|---|---|---|
> | `0x66096e581863EC2682e4E317Da41B80510a274F6` | EOA | 2026-06-03 | EOA |
> | `0x18d32B1AB042b5E9a3430e77fDE8B4783A019234` | EOA | 2025-04-29 | EOA |
> | `0xb93C042c688F1Cf038bab03C4F832F2630Bb7d8F` | EOA | 2025-04-11 | EOA |
> | `0x66892C66711B2640360C3123E6C23C0cFa50550F` | EOA | 2024-04-04 | EOA |
> | `0xE3F95F2e1aDEC092337FB5D93C1fE87558658b11` | EOA | 2024-04-04 | EOA |
> | `0x99682F56F4ccCF61BD7e449924f2f62D395e1E45` | EOA | 2024-02-21 | EOA |
> | `0x980742eDEA6b0df3566C19Ff4945c57E95449a13` | EOA | 2025-10-15 | EOA |
> | `0x54D0D64f7326b128959bf37Ed7B5f2510656a471` | EOA | 2023-11-20 | EOA |
> | `0xE987E14b2E204fdf5827a3cFCa7D476E8Df6a99E` | EOA | 2023-11-15 | EOA |
> | `0xe5cA87dA3A209aD85FdcbB515e1bD92644e9E1A6` | EOA | 2023-11-15 | EOA |

> **Quorum history:**
>   - 2023-11-14: 🔴 decreased 5 → 2
>   - 2023-11-20: 🟢 increased 2 → 3
>   - 2023-11-20: 🟢 increased 3 → 4
>   - 2024-01-17: 🟢 increased 4 → 5

> **Signers of `Gnosis Safe 3/6` (0xA075...C344):**

> | Signer | Type | Owner Since | Notes |
> |---|---|---|---|
> | `0xc8C4fc0AB061e284367b8f56dF418dDf0aa0eE39` | EOA | 2026-06-13 | EOA |
> | `0x0E5FB5A407d2d41a66ADB575b8Ab978263e6291e` | EOA | — | EOA |
> | `0x66961682d9B0eCc6Ba1660329956CF9A2d0741a9` | EOA | — | EOA |
> | `0x1958E16afA330C999F842D6dB6638e05625B6215` | EOA | — | EOA |
> | `0xF931B1D75E31BD14866dAd6e0BcBb795c4980d78` | EOA | — | EOA |
> | `0x8fD62c4cdDf7496B65C940cBD8B0b3B384b313a2` | EOA | — | EOA |

### > 🟢 `PROPOSER_ROLE`

> **Hash:** `0xb09aa5aeb3702cfd50b6b62bc4532604938f21248a27a1d5ca736082b6819cc1`  
> **Managed by:** `DEFAULT_ADMIN_ROLE`  
> **Privileged write functions:**
> - `schedule(address target, uint256 value, bytes calldata data, bytes32 predecessor, bytes32 salt, uint256 delay)` — Schedule an operation containing a single transaction. Emits {CallSalt} if salt is nonzero, and {CallScheduled}.
> - `scheduleBatch(address[] calldata targets, uint256[] calldata values, bytes[] calldata payloads, bytes32 predecessor, bytes32 salt, uint256 delay)` — Schedule an operation containing a batch of transactions. Emits {CallSalt} if salt is nonzero, and one {CallScheduled} event per transaction in the batch.

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x3B0AAf6e6fCd4a7cEEf8c92C32DFeA9E64dC1862` | Gnosis Safe 5/10 | 🟢 LOW | 2026-06-12 | Events only · hasRole ✓ | 5/10 signers |

> **Signers of `Gnosis Safe 5/10` (0x3B0A...1862):**

> | Signer | Type | Owner Since | Notes |
> |---|---|---|---|
> | `0x66096e581863EC2682e4E317Da41B80510a274F6` | EOA | 2026-06-03 | EOA |
> | `0x18d32B1AB042b5E9a3430e77fDE8B4783A019234` | EOA | 2025-04-29 | EOA |
> | `0xb93C042c688F1Cf038bab03C4F832F2630Bb7d8F` | EOA | 2025-04-11 | EOA |
> | `0x66892C66711B2640360C3123E6C23C0cFa50550F` | EOA | 2024-04-04 | EOA |
> | `0xE3F95F2e1aDEC092337FB5D93C1fE87558658b11` | EOA | 2024-04-04 | EOA |
> | `0x99682F56F4ccCF61BD7e449924f2f62D395e1E45` | EOA | 2024-02-21 | EOA |
> | `0x980742eDEA6b0df3566C19Ff4945c57E95449a13` | EOA | 2025-10-15 | EOA |
> | `0x54D0D64f7326b128959bf37Ed7B5f2510656a471` | EOA | 2023-11-20 | EOA |
> | `0xE987E14b2E204fdf5827a3cFCa7D476E8Df6a99E` | EOA | 2023-11-15 | EOA |
> | `0xe5cA87dA3A209aD85FdcbB515e1bD92644e9E1A6` | EOA | 2023-11-15 | EOA |

> **Quorum history:**
>   - 2023-11-14: 🔴 decreased 5 → 2
>   - 2023-11-20: 🟢 increased 2 → 3
>   - 2023-11-20: 🟢 increased 3 → 4
>   - 2024-01-17: 🟢 increased 4 → 5

### > 🟢 `WHITELISTED_EXECUTOR_ROLE`

> **Hash:** `0x389e8c0e82c32d300e95b13fa579aabf6ac32df2485cb1f756e174c811676cb2`  
> **Managed by:** `DEFAULT_ADMIN_ROLE`  
> **Privileged write functions:**
> - `executeWhitelisted(address target, uint256 value, bytes calldata data)` — Executes a whitelisted function. /
> - `executeWhitelistedBatch(address[] calldata targets, uint256[] calldata values, bytes[] calldata payloads)` — Executes a batch of whitelisted functions. /

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x3B0AAf6e6fCd4a7cEEf8c92C32DFeA9E64dC1862` | Gnosis Safe 5/10 | 🟢 LOW | 2026-06-12 | Events only · hasRole ✓ | 5/10 signers |

> **Signers of `Gnosis Safe 5/10` (0x3B0A...1862):**

> | Signer | Type | Owner Since | Notes |
> |---|---|---|---|
> | `0x66096e581863EC2682e4E317Da41B80510a274F6` | EOA | 2026-06-03 | EOA |
> | `0x18d32B1AB042b5E9a3430e77fDE8B4783A019234` | EOA | 2025-04-29 | EOA |
> | `0xb93C042c688F1Cf038bab03C4F832F2630Bb7d8F` | EOA | 2025-04-11 | EOA |
> | `0x66892C66711B2640360C3123E6C23C0cFa50550F` | EOA | 2024-04-04 | EOA |
> | `0xE3F95F2e1aDEC092337FB5D93C1fE87558658b11` | EOA | 2024-04-04 | EOA |
> | `0x99682F56F4ccCF61BD7e449924f2f62D395e1E45` | EOA | 2024-02-21 | EOA |
> | `0x980742eDEA6b0df3566C19Ff4945c57E95449a13` | EOA | 2025-10-15 | EOA |
> | `0x54D0D64f7326b128959bf37Ed7B5f2510656a471` | EOA | 2023-11-20 | EOA |
> | `0xE987E14b2E204fdf5827a3cFCa7D476E8Df6a99E` | EOA | 2023-11-15 | EOA |
> | `0xe5cA87dA3A209aD85FdcbB515e1bD92644e9E1A6` | EOA | 2023-11-15 | EOA |

> **Quorum history:**
>   - 2023-11-14: 🔴 decreased 5 → 2
>   - 2023-11-20: 🟢 increased 2 → 3
>   - 2023-11-20: 🟢 increased 3 → 4
>   - 2024-01-17: 🟢 increased 4 → 5

> #### ⏩ Functions that skip the 1d delay

> `WHITELISTED_EXECUTOR_ROLE` (Safe 5/10 `0x3B0A...1862`) can call the functions below through `executeWhitelisted` / `executeWhitelistedBatch` at once, with any arguments.
> Adding or removing a function goes through the timelock itself, so it waits the 1d delay.
> `execute` and `executeBatch` still wait the full delay.

> | Target | Function | Status |
> |---|---|---|
> | EthenaMinting `0xe349...62d3` | `addWhitelistedBenefactor(address)` | callable now (the timelock holds `DEFAULT_ADMIN_ROLE`) |
> | EthenaMinting `0xe349...62d3` | `removeWhitelistedBenefactor(address)` | callable now (the timelock holds `DEFAULT_ADMIN_ROLE`) |
> | EthenaMinting `0xe349...62d3` | `revokeRole(bytes32,address)` | callable now (the timelock holds `DEFAULT_ADMIN_ROLE`) |
> | EthenaMinting `0xe349...62d3` | `transferToCustody(address,address,uint128)` | callable now (the timelock holds `COLLATERAL_MANAGER_ROLE`) |
> | EthenaMinting `0xe349...62d3` | `disableMintRedeem()` | blocked: needs `GATEKEEPER_ROLE`, which the timelock does not hold; one delayed grant would unblock it |
> | EthenaMinting `0xe349...62d3` | `removeCollateralManagerRole(address)` | blocked: needs `GATEKEEPER_ROLE`, which the timelock does not hold; one delayed grant would unblock it |
> | EthenaMinting `0xe349...62d3` | `removeMinterRole(address)` | blocked: needs `GATEKEEPER_ROLE`, which the timelock does not hold; one delayed grant would unblock it |
> | EthenaMinting `0xe349...62d3` | `removeRedeemerRole(address)` | blocked: needs `GATEKEEPER_ROLE`, which the timelock does not hold; one delayed grant would unblock it |
> | `0x5d3a...ef34`, holds 1,759.99M USDe, 36.2% of its supply | `setPeer(uint32,bytes32)` | owned by the timelock; outside this scan, its gate is not checked |
> | `0x9d39...3497`, holds 1,065.52M USDe, 21.9% of its supply | `addToBlacklist(address,bool)` | owned by the timelock; outside this scan, its gate is not checked |

> _Not checked, outside this scan: 46 more function(s) on `0x211c...e5d2`, `0x5853...0133`, `0x5d05...ec7c`, `0x73e3...3728`, `0x8be3...b3b9`._

---
<a id="c-0xe3490297a08d6fc8da46edb7b6142e4f461b62d3"></a>
## > EthenaMinting `0xe3490297a08d6fC8Da46Edb7B6142E4F461b62D3`

> > 💰 **Inherited supply authority** — holds `minter()` on **USDe**. Access controls on this contract gate root token supply.

> 🔒 **Immutable References:** `usde()` → USDe (USDe), `uSDe()` → USDe (USDe)

> ✅ **Two-step admin transfer:** `transferAdmin + acceptAdmin` — prevents accidental hand-off (request → accept flow).

### > 🟢 `COLLATERAL_MANAGER_ROLE`

> **Hash:** `0x85e8f2d6819d6b24108062d87ea08f54651bcb8960d98062d3faf96e7873b8b9`  
> **Managed by:** `DEFAULT_ADMIN_ROLE`  
> **Privileged write functions:**  
> **Capabilities:** 💰 **SUPPLY**
> - `transferToCustody(address wallet, address asset, uint128 amount)` — transfers an asset to a custody wallet `[SUPPLY]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xE8Dc0Fab349EA169283C48Ccfd09d797E6DB7c94` | TimelockController (1d) | 🟢 LOW | 2026-11-11 🆕 | Events only · hasRole ✓ | 1d delay (⚠ changed 1x); transferToCustody skips the delay (Safe 5/10 `0x3B0A...1862` via executeWhitelisted) |

> **🕘 Previous Holders (1)** _(verified inactive — `hasRole`/`is` returned false)_:

> | Address | Name / Type | Granted | Status |
> |---|---|---|---|
> | `0x3B0AAf6e6fCd4a7cEEf8c92C32DFeA9E64dC1862` | Gnosis Safe 5/10 | 2025-02-04 | 🕘 HISTORICAL |


> **Delay history for `TimelockController (1d)` (0xE8Dc...7c94):** 1d → 1d

### > 🟢 `DEFAULT_ADMIN_ROLE` 🔄 5 changes

> **Hash:** `0x0000000000000000000000000000000000000000000000000000000000000000`  
> **Managed by:** `DEFAULT_ADMIN_ROLE`  
> **Privileged write functions:**  
> **Capabilities:** ⚙️ **CONFIG** 💰 **SUPPLY**
> - `setGlobalMaxMintPerBlock(uint128 _globalMaxMintPerBlock)` — Sets the overall, global maximum USDe mint size per block `[SUPPLY]`
> - `setGlobalMaxRedeemPerBlock(uint128 _globalMaxRedeemPerBlock)` — Sets the overall, global maximum USDe redeem size per block `[SUPPLY]`
> - `removeSupportedAsset(address asset)` — Removes an asset from the supported assets list `[SUPPLY]`
> - `removeCustodianAddress(address custodian)` — Removes an custodian from the custodian address list `[CONFIG]`
> - `removeWhitelistedBenefactor(address benefactor)` — Removes the benefactor address from the benefactor whitelist
> - `addCustodianAddress(address custodian)` — Adds an custodian to the supported custodians list. `[CONFIG]`
> - `addWhitelistedBenefactor(address benefactor)` — Adds a benefactor address to the benefactor whitelist
> - `addSupportedAsset(address asset, TokenConfig memory _tokenConfig)` — (auto) Whitelist a collateral asset that can be used for minting `[SUPPLY]`
> - `setMaxMintPerBlock(uint128 _maxMintPerBlock, address asset)` — (auto) Set the maximum tokens that can be minted per block `[SUPPLY]`
> - `setMaxRedeemPerBlock(uint128 _maxRedeemPerBlock, address asset)` — (auto) Set the maximum tokens that can be redeemed per block `[SUPPLY]`
> - `setTokenType(address asset, TokenType tokenType)`
> - `setStablesDeltaLimit(uint128 _stablesDeltaLimit)` — set the allowed price delta in bps for stablecoin minting `[CONFIG]`
> - `transferAdmin(address newAdmin)` — Transfer the admin role to a new address This can ONLY be executed by the current admin
> - `grantRole(bytes32 role, address account)` — grant a role can only be executed by the current single admin admin role cannot be granted externally
> - `revokeRole(bytes32 role, address account)` — revoke a role can only be executed by the current admin admin role cannot be revoked
> - `acceptAdmin()` — Second step of `transferAdmin + acceptAdmin` — callable by the pending holder set via `transferAdmin`, not by the current role. Included here to surface the full transfer handoff. `[CONFIG]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xE8Dc0Fab349EA169283C48Ccfd09d797E6DB7c94` | TimelockController (1d) | 🟢 LOW | 2026-07-13 | Events only · hasRole ✓ | 1d delay (⚠ changed 1x); addWhitelistedBenefactor, removeWhitelistedBenefactor, revokeRole skip the delay (Safe 5/10 `0x3B0A...1862` via executeWhitelisted) |

> **🕘 Previous Holders (2)** _(verified inactive — `hasRole`/`is` returned false)_:

> | Address | Name / Type | Granted | Status |
> |---|---|---|---|
> | `0x3B0AAf6e6fCd4a7cEEf8c92C32DFeA9E64dC1862` | Gnosis Safe 5/10 | 2024-06-21 | 🕘 HISTORICAL |
> | `0x8dE54b1cefEdeAB1766b947c7D9A9963436E8FaE` | EOA | 2024-06-21 | 🕘 HISTORICAL |


> **Delay history for `TimelockController (1d)` (0xE8Dc...7c94):** 1d → 1d

### > 🔴 `GATEKEEPER_ROLE` 🔄 6 changes

> **Hash:** `0x3c63e605be3290ab6b04cfc46c6e1516e626d43236b034f09d7ede1d017beb0c`  
> **Managed by:** `DEFAULT_ADMIN_ROLE`  
> **Privileged write functions:**  
> **Capabilities:** ⚙️ **CONFIG** ⏸️ **PAUSE** 💰 **SUPPLY**
> - `disableMintRedeem()` — Disables the mint and redeem `[PAUSE]`
> - `removeMinterRole(address minter)` — Removes the minter role from an account, this can ONLY be executed by the gatekeeper role `[SUPPLY, CONFIG]`
> - `removeRedeemerRole(address redeemer)` — Removes the redeemer role from an account, this can ONLY be executed by the gatekeeper role `[CONFIG]`
> - `removeCollateralManagerRole(address collateralManager)` — Removes the collateral manager role from an account, this can ONLY be executed by the gatekeeper role `[SUPPLY, CONFIG]`

> **Members (4):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x0F566cC38677239Bed459047065925654b6d5BD9` | EOA | 🔴 CRITICAL | 2024-06-24 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x496011675b197CC136B48BC19D848FE26D3a8996` | EOA | 🔴 CRITICAL | 2024-06-24 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0xAB9110d36B030bAe812CD3BB7B9dE805A64AA7dC` | EOA | 🔴 CRITICAL | 2024-06-24 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0xb6ECaE7413A3E78a3e10f15aFE3066e79566CCA3` | EOA | 🔴 CRITICAL | 2024-06-24 | Events only · hasRole ✓ | ⚠️ Single private key |

> **🕘 Previous Holders (1)** _(verified inactive — `hasRole`/`is` returned false)_:

> | Address | Name / Type | Granted | Status |
> |---|---|---|---|
> | `0xd2845325d7348c5DaE630BA236bcB53163b07057` | EOA | 2024-06-24 | 🕘 HISTORICAL |

### > 🔴 `MINTER_ROLE` 🔄 60 changes

> **Hash:** `0x9f2df0fed2c77648de5860a4cc508cd0818c85b8b8a1ab4ceeef8d981c8956a6`  
> **Managed by:** `DEFAULT_ADMIN_ROLE`  
> **Privileged write functions:**  
> **Capabilities:** 💰 **SUPPLY**
> - `mint(Order calldata order, Route calldata route, Signature calldata signature)` — Mint stablecoins from assets / `[SUPPLY]`
> - `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)` — Mint stablecoins from assets / `[SUPPLY]`

> **Members (20):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x03984DDEF40850bB9862Ec09037853630d7b6Ae4` | EOA | 🔴 CRITICAL | 2024-07-04 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x0B23d23939A1731289EAA04f62BA1dd4Ecdd5c7d` | EOA | 🔴 CRITICAL | 2024-07-04 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x24bE9948466FEcEB22A9B77b19e404F2119fb962` | EOA | 🔴 CRITICAL | 2024-07-04 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x4d394F45dFaDef5522759c511702Db97690A5C12` | EOA | 🔴 CRITICAL | 2024-07-04 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x57093ffEdC2F49Eb3a5A11b63C0f4Ca1B75C5CB7` | EOA | 🔴 CRITICAL | 2024-07-04 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x57FefB75863cc64fECF11ac99d7A5b60EBE0080f` | EOA | 🔴 CRITICAL | 2024-07-04 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x64004ae464f49C30a188C34E01B0dC66c8bEb21E` | EOA | 🔴 CRITICAL | 2024-07-04 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x655a1B0124b39B2d7C7F62a99627a891faD93B7B` | EOA | 🔴 CRITICAL | 2024-07-04 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x661Ca83074b8Ec630825D4604455325499F951a1` | EOA | 🔴 CRITICAL | 2024-07-04 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x6F1d2df2ACc5f2dA3167Ad1967b648207cfC63DB` | EOA | 🔴 CRITICAL | 2024-07-04 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x6FD5ffEe1220b0458c2114d6ce7fB4dE2BC8fEE6` | EOA | 🔴 CRITICAL | 2024-07-04 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x71C95AAA22696d745E378486b769eE47cA23797c` | EOA | 🔴 CRITICAL | 2024-07-04 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x7d69817Ea29244504c1A97B66E2C990F25DF7599` | EOA | 🔴 CRITICAL | 2024-07-04 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x950c886CC6B9d420455985c3D31090AA060e96C8` | EOA | 🔴 CRITICAL | 2024-07-04 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x9b6889199627f78470EA230cC7Df974239e0a5e5` | EOA | 🔴 CRITICAL | 2024-07-04 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0xA22C29b20f9Be2C809979Ed606b24Fe5286AC8F2` | EOA | 🔴 CRITICAL | 2024-07-04 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0xD0899998CCEB5B3df5cdcFaAdd43e53B8e1d553e` | EOA | 🔴 CRITICAL | 2024-07-04 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0xb229D6dB056750E22499191156Bf4c3654DF3826` | EOA | 🔴 CRITICAL | 2024-07-04 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0xc3309fDDFC8297c39A38d5D872a37222f98DAd37` | EOA | 🔴 CRITICAL | 2024-07-04 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0xcD992cFB025014C01EBc2f2311c3F87aA8411d9c` | EOA | 🔴 CRITICAL | 2024-07-04 | Events only · hasRole ✓ | ⚠️ Single private key |

> **🕘 Previous Holders (20)** _(verified inactive — `hasRole`/`is` returned false)_:

> | Address | Name / Type | Granted | Status |
> |---|---|---|---|
> | `0x06f7EC521a79e1DC9A1263f412752A016eC39A92` | EOA | 2024-06-26 | 🕘 HISTORICAL |
> | `0x19c9e1e75A648D95e447b1529Ba173D18586aF4B` | EOA | 2024-06-26 | 🕘 HISTORICAL |
> | `0x2064990663719eeE3C4cDa48Fb1B687bda1cCe01` | EOA | 2024-06-26 | 🕘 HISTORICAL |
> | `0x3B5553E7a6b307af0F7980cc27B16f4ACaD9e64c` | EOA | 2024-06-26 | 🕘 HISTORICAL |
> | `0x508557fe932990DA2FE7259B76361B8cA0d01ae1` | EOA | 2024-06-26 | 🕘 HISTORICAL |
> | | | | _+15 more_ |

### > 🔴 `REDEEMER_ROLE` 🔄 60 changes

> **Hash:** `0x44ac9762eec3a11893fefb11d028bb3102560094137c3ed4518712475b2577cc`  
> **Managed by:** `DEFAULT_ADMIN_ROLE`  
> **Privileged write functions:**  
> **Capabilities:** 💰 **SUPPLY**
> - `redeem(Order calldata order, Signature calldata signature)` — Redeem stablecoins for assets / `[SUPPLY]`

> **Members (20):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x03984DDEF40850bB9862Ec09037853630d7b6Ae4` | EOA | 🔴 CRITICAL | 2024-07-08 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x0B23d23939A1731289EAA04f62BA1dd4Ecdd5c7d` | EOA | 🔴 CRITICAL | 2024-07-08 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x24bE9948466FEcEB22A9B77b19e404F2119fb962` | EOA | 🔴 CRITICAL | 2024-07-08 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x4d394F45dFaDef5522759c511702Db97690A5C12` | EOA | 🔴 CRITICAL | 2024-07-08 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x57093ffEdC2F49Eb3a5A11b63C0f4Ca1B75C5CB7` | EOA | 🔴 CRITICAL | 2024-07-08 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x57FefB75863cc64fECF11ac99d7A5b60EBE0080f` | EOA | 🔴 CRITICAL | 2024-07-08 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x64004ae464f49C30a188C34E01B0dC66c8bEb21E` | EOA | 🔴 CRITICAL | 2024-07-08 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x655a1B0124b39B2d7C7F62a99627a891faD93B7B` | EOA | 🔴 CRITICAL | 2024-07-08 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x661Ca83074b8Ec630825D4604455325499F951a1` | EOA | 🔴 CRITICAL | 2024-07-08 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x6F1d2df2ACc5f2dA3167Ad1967b648207cfC63DB` | EOA | 🔴 CRITICAL | 2024-07-08 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x6FD5ffEe1220b0458c2114d6ce7fB4dE2BC8fEE6` | EOA | 🔴 CRITICAL | 2024-07-08 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x71C95AAA22696d745E378486b769eE47cA23797c` | EOA | 🔴 CRITICAL | 2024-07-08 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x7d69817Ea29244504c1A97B66E2C990F25DF7599` | EOA | 🔴 CRITICAL | 2024-07-08 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x950c886CC6B9d420455985c3D31090AA060e96C8` | EOA | 🔴 CRITICAL | 2024-07-08 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0x9b6889199627f78470EA230cC7Df974239e0a5e5` | EOA | 🔴 CRITICAL | 2024-07-08 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0xA22C29b20f9Be2C809979Ed606b24Fe5286AC8F2` | EOA | 🔴 CRITICAL | 2024-07-08 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0xD0899998CCEB5B3df5cdcFaAdd43e53B8e1d553e` | EOA | 🔴 CRITICAL | 2024-07-08 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0xb229D6dB056750E22499191156Bf4c3654DF3826` | EOA | 🔴 CRITICAL | 2024-07-08 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0xc3309fDDFC8297c39A38d5D872a37222f98DAd37` | EOA | 🔴 CRITICAL | 2024-07-08 | Events only · hasRole ✓ | ⚠️ Single private key |
> | `0xcD992cFB025014C01EBc2f2311c3F87aA8411d9c` | EOA | 🔴 CRITICAL | 2024-07-08 | Events only · hasRole ✓ | ⚠️ Single private key |

> **🕘 Previous Holders (20)** _(verified inactive — `hasRole`/`is` returned false)_:

> | Address | Name / Type | Granted | Status |
> |---|---|---|---|
> | `0x06f7EC521a79e1DC9A1263f412752A016eC39A92` | EOA | 2024-06-26 | 🕘 HISTORICAL |
> | `0x19c9e1e75A648D95e447b1529Ba173D18586aF4B` | EOA | 2024-06-26 | 🕘 HISTORICAL |
> | `0x2064990663719eeE3C4cDa48Fb1B687bda1cCe01` | EOA | 2024-06-26 | 🕘 HISTORICAL |
> | `0x3B5553E7a6b307af0F7980cc27B16f4ACaD9e64c` | EOA | 2024-06-26 | 🕘 HISTORICAL |
> | `0x508557fe932990DA2FE7259B76361B8cA0d01ae1` | EOA | 2024-06-26 | 🕘 HISTORICAL |
> | | | | _+15 more_ |

### > 🟢 `admin()`


> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xE8Dc0Fab349EA169283C48Ccfd09d797E6DB7c94` | TimelockController (1d) | 🟢 LOW | — | Events only | 1d delay (⚠ changed 1x) |


> **Delay history for `TimelockController (1d)` (0xE8Dc...7c94):** 1d → 1d

### > 🟢 `owner()`


> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xE8Dc0Fab349EA169283C48Ccfd09d797E6DB7c94` | TimelockController (1d) | 🟢 LOW | — | Storage only | 1d delay (⚠ changed 1x) |


> **Delay history for `TimelockController (1d)` (0xE8Dc...7c94):** 1d → 1d

### > 🔴 `benefactor()` · 👤 user


> **Members: 630** _(KYC-whitelisted participants — individual addresses omitted)_


### > 🔴 `beneficiary()` · 👤 user


> **Members: 22** _(KYC-whitelisted participants — individual addresses omitted)_


### > 🔴 `delegatedSigner()` · 👤 user


> **Members: 19** _(KYC-whitelisted participants — individual addresses omitted)_


### > 🔴 `custodianAddress()` · 📋 operational


> **Members (6):**

> | Address | Name / Type | Granted | Source | Details |
> |---|---|---|---|---|
> | `0x12FDB344e4D195fF6613D0f742a6E38344c8b455` | EOA | — | Events only | ⚠️ Single private key |
> | `0x1c3b25019eD4e4876E7Af7903cc3e1e23287C337` | EOA | — | Events only | ⚠️ Single private key |
> | `0x2d4d2A025b10C09BDbd794B4FCe4F7ea8C7d7bB4` | EOA | — | Events only | ⚠️ Single private key |
> | `0x32b24247cbcE7c17b0017A2159a9FA481f401b16` | EOA | — | Events only | ⚠️ Single private key |
> | `0x8f0eE0393Eae7fc1638BD7860a3FEc6a663786AE` | EOA | — | Events only | ⚠️ Single private key |
> | `0xAFBb1a7E9ddEf38D9bC4A220E702B18DAcaa2a62` | EOA | — | Events only | ⚠️ Single private key |

> #### 🔧 Permissioned Parameters

> **`disableMintRedeem`** ❄️ **DORMANT** 🔴 **SILENT** *(no event)*

> > 🔴 **Silent setter** — no change event emitted. History reconstructed from calldata (txlist, Safe, Timelock, Governor); pre-governance eras may be missing.

> > This parameter has never been changed since deployment.

> | Field | Value |
> |---|---|
> | Setter | `disableMintRedeem()` |
> | Gated by | `GATEKEEPER_ROLE` |
> | Tags | `PAUSE` |
> | Last called | — |
> | Called by | — |
> | Total calls | 0 ❄️ |

> **`globalConfig.globalMaxMintPerBlock`**

> | Field | Value |
> |---|---|
> | Current Value | `50000000000000000000000000 (50,000,000.000000e18)` |
> | Setter | `setGlobalMaxMintPerBlock(uint128 _globalMaxMintPerBlock)` |
> | Gated by | `DEFAULT_ADMIN_ROLE` |
> | Tags | `SUPPLY` |
> | Last changed | 2025-07-25 |
> | Changed by | `0x3B0A...1862` (Gnosis Safe 5/10) |
> | Total changes | 3 |

> **Recent changes:**

> | # | Value | Set By | Date |
> |---|---|---|---|
> | 1 | `_globalMaxMintPerBlock=200000000000000000000000000 (200,000,000.000000e18)` | `0x3B0A...1862` (Gnosis Safe 5/10) | 2025-07-25 |
> | 2 | `_globalMaxMintPerBlock=20000000000000000000000000 (20,000,000.000000e18)` | `0x3B0A...1862` (Gnosis Safe 5/10) | 2025-05-16 |
> | 3 | `_globalMaxMintPerBlock=10200000000000000000000000 (10,200,000.000000e18)` | `0x3B0A...1862` (Gnosis Safe 5/10) | 2024-11-28 |

> **`globalConfig.globalMaxRedeemPerBlock`** 🔄 **ACTIVE** (5 changes)

> > ⚠️ This parameter has been changed **5 times** — monitor for unexpected modifications.

> | Field | Value |
> |---|---|
> | Current Value | `20000000000000000000000000 (20,000,000.000000e18)` |
> | Setter | `setGlobalMaxRedeemPerBlock(uint128 _globalMaxRedeemPerBlock)` |
> | Gated by | `DEFAULT_ADMIN_ROLE` |
> | Tags | `SUPPLY` |
> | Last changed | 2025-08-05 |
> | Changed by | `0x3B0A...1862` (Gnosis Safe 5/10) |
> | Total changes | 5 🔄 |

> **Recent changes:**

> | # | Value | Set By | Date |
> |---|---|---|---|
> | 1 | `_globalMaxRedeemPerBlock=10000000000000000000000000 (10,000,000.000000e18)` | `0x3B0A...1862` (Gnosis Safe 5/10) | 2025-08-05 |
> | 2 | `_globalMaxRedeemPerBlock=2000000000000000000000000 (2,000,000.000000e18)` | `0x3B0A...1862` (Gnosis Safe 5/10) | 2025-03-04 |
> | 3 | `_globalMaxRedeemPerBlock=10000000000000000000000000 (10,000,000.000000e18)` | `0x3B0A...1862` (Gnosis Safe 5/10) | 2025-02-25 |
> | 4 | `_globalMaxRedeemPerBlock=2000000000000000000000000 (2,000,000.000000e18)` | `0x3B0A...1862` (Gnosis Safe 5/10) | 2025-02-13 |
> | 5 | `_globalMaxRedeemPerBlock=10200000000000000000000000 (10,200,000.000000e18)` | `0x3B0A...1862` (Gnosis Safe 5/10) | 2025-02-11 |

> **`stablesDeltaLimit`** ❄️ **DORMANT** 🔴 **SILENT** *(no event)*

> > 🔴 **Silent setter** — no change event emitted. History reconstructed from calldata (txlist, Safe, Timelock, Governor); pre-governance eras may be missing.

> > This parameter has never been changed since deployment.

> | Field | Value |
> |---|---|
> | Current Value | `0` |
> | Setter | `setStablesDeltaLimit(uint128 _stablesDeltaLimit)` |
> | Gated by | `DEFAULT_ADMIN_ROLE` |
> | Tags | `CONFIG` |
> | Last changed | — |
> | Changed by | — |
> | Total changes | 0 ❄️ |

> **`tokenConfig.maxMintPerBlock`** *(per-asset)* 🔄 **ACTIVE** (15 changes)

> > ⚠️ **Over-counted history** — the 5 retained history rows resolve to only 1 distinct transaction(s), so some rows are duplicate records of the same call. Treat the change count as an upper bound.

> > ⚠️ This parameter has been changed **15 times** — monitor for unexpected modifications.

> | Asset | Current Value |
> |---|---|
> | USAT (TransparentUpgradeableProxy) `0x0704...8b68` | `50000000000000000000000000 (50,000,000.000000e18)` |
> | DAI (Dai) `0x6B17...1d0F` | `2000000000000000000000000 (2,000,000.000000e18)` |
> | PYUSD (AdminUpgradeabilityProxy) `0x6c3e...A0e8` | `50000000000000000000000000 (50,000,000.000000e18)` |
> | RLUSD (StablecoinProxy) `0x8292...17eD` | `50000000000000000000000000 (50,000,000.000000e18)` |
> | USDC (FiatTokenProxy) `0xA0b8...eB48` | `50000000000000000000000000 (50,000,000.000000e18)` |
> | USDtb (TransparentUpgradeableProxy) `0xC139...aC1C` | `50000000000000000000000000 (50,000,000.000000e18)` |
> | MegaUSD `0xEc2A...3926` | `0` |
> | USDT (TetherToken) `0xdAC1...1ec7` | `50000000000000000000000000 (50,000,000.000000e18)` |
> | USDG (ERC1967Proxy) `0xe343...491D` | `50000000000000000000000000 (50,000,000.000000e18)` |

> | Field | Value |
> |---|---|
> | Setter | `setMaxMintPerBlock(uint128 _maxMintPerBlock, address asset)` |
> | Gated by | `DEFAULT_ADMIN_ROLE` |
> | Tags | `SUPPLY` |
> | Last changed | 2026-11-19 |
> | Changed by | `0x3520...0E8f` (EOA) |
> | Total changes | 15 🔄 |

> **Recent changes (showing last 5 of 15):**

> | # | Asset | Value | Set By | Date |
> |---|---|---|---|---|
> | 1 | USAT (TransparentUpgradeableProxy) | `50000000000000000000000000 (50,000,000.000000e18)` | `0x3520...0E8f` (EOA) | 2026-11-19 |
> | 2 | RLUSD (StablecoinProxy) | `50000000000000000000000000 (50,000,000.000000e18)` | `0x3520...0E8f` (EOA) | 2026-11-19 |
> | 3 | USDtb (TransparentUpgradeableProxy) | `50000000000000000000000000 (50,000,000.000000e18)` | `0x3520...0E8f` (EOA) | 2026-11-19 |
> | 4 | PYUSD (AdminUpgradeabilityProxy) | `50000000000000000000000000 (50,000,000.000000e18)` | `0x3520...0E8f` (EOA) | 2026-11-19 |
> | 5 | USDG (ERC1967Proxy) | `50000000000000000000000000 (50,000,000.000000e18)` | `0x3520...0E8f` (EOA) | 2026-11-19 |

> **`tokenConfig.maxRedeemPerBlock`** *(per-asset)* 🔄 **ACTIVE** (15 changes)

> > ⚠️ **Over-counted history** — the 5 retained history rows resolve to only 1 distinct transaction(s), so some rows are duplicate records of the same call. Treat the change count as an upper bound.

> > ⚠️ This parameter has been changed **15 times** — monitor for unexpected modifications.

> | Asset | Current Value |
> |---|---|
> | USAT (TransparentUpgradeableProxy) `0x0704...8b68` | `20000000000000000000000000 (20,000,000.000000e18)` |
> | DAI (Dai) `0x6B17...1d0F` | `2000000000000000000000000 (2,000,000.000000e18)` |
> | PYUSD (AdminUpgradeabilityProxy) `0x6c3e...A0e8` | `20000000000000000000000000 (20,000,000.000000e18)` |
> | RLUSD (StablecoinProxy) `0x8292...17eD` | `20000000000000000000000000 (20,000,000.000000e18)` |
> | USDC (FiatTokenProxy) `0xA0b8...eB48` | `20000000000000000000000000 (20,000,000.000000e18)` |
> | USDtb (TransparentUpgradeableProxy) `0xC139...aC1C` | `20000000000000000000000000 (20,000,000.000000e18)` |
> | MegaUSD `0xEc2A...3926` | `0` |
> | USDT (TetherToken) `0xdAC1...1ec7` | `20000000000000000000000000 (20,000,000.000000e18)` |
> | USDG (ERC1967Proxy) `0xe343...491D` | `20000000000000000000000000 (20,000,000.000000e18)` |

> | Field | Value |
> |---|---|
> | Setter | `setMaxRedeemPerBlock(uint128 _maxRedeemPerBlock, address asset)` |
> | Gated by | `DEFAULT_ADMIN_ROLE` |
> | Tags | `SUPPLY` |
> | Last changed | 2026-09-23 |
> | Changed by | `0x3520...0E8f` (EOA) |
> | Total changes | 15 🔄 |

> **Recent changes (showing last 5 of 15):**

> | # | Asset | Value | Set By | Date |
> |---|---|---|---|---|
> | 1 | USDtb (TransparentUpgradeableProxy) | `20000000000000000000000000 (20,000,000.000000e18)` | `0x3520...0E8f` (EOA) | 2026-09-23 |
> | 2 | PYUSD (AdminUpgradeabilityProxy) | `20000000000000000000000000 (20,000,000.000000e18)` | `0x3520...0E8f` (EOA) | 2026-09-23 |
> | 3 | USDG (ERC1967Proxy) | `20000000000000000000000000 (20,000,000.000000e18)` | `0x3520...0E8f` (EOA) | 2026-09-23 |
> | 4 | MegaUSD | `20000000000000000000000000 (20,000,000.000000e18)` | `0x3520...0E8f` (EOA) | 2026-09-23 |
> | 5 | USDC (FiatTokenProxy) | `20000000000000000000000000 (20,000,000.000000e18)` | `0x3520...0E8f` (EOA) | 2026-09-23 |

> **`tokenConfig.tokenType`** *(per-asset)* ❄️ **DORMANT**

> > This parameter has never been changed since deployment.

> | Asset | Current Value |
> |---|---|
> | USAT (TransparentUpgradeableProxy) `0x0704...8b68` | `0` |
> | DAI (Dai) `0x6B17...1d0F` | `0` |
> | PYUSD (AdminUpgradeabilityProxy) `0x6c3e...A0e8` | `0` |
> | RLUSD (StablecoinProxy) `0x8292...17eD` | `0` |
> | USDC (FiatTokenProxy) `0xA0b8...eB48` | `0` |
> | USDtb (TransparentUpgradeableProxy) `0xC139...aC1C` | `0` |
> | USDT (TetherToken) `0xdAC1...1ec7` | `0` |
> | USDG (ERC1967Proxy) `0xe343...491D` | `0` |

> | Field | Value |
> |---|---|
> | Setter | `setTokenType(address asset, TokenType tokenType)` |
> | Gated by | `DEFAULT_ADMIN_ROLE` |
> | Tags | — |
> | Last changed | — |
> | Changed by | — |
> | Total changes | 0 ❄️ |

> #### 💰 Supply Actions

> _Mint / redeem / burn call tracking — last 5 calls per function, total counts preserved._

> **`addSupportedAsset`** *(per-asset)* 🔄 **ACTIVE** (6 changes)

> > ⚠️ This parameter has been changed **6 times** — monitor for unexpected modifications.

> | Field | Value |
> |---|---|
> | Setter | `addSupportedAsset(address asset, TokenConfig memory _tokenConfig)` |
> | Gated by | `DEFAULT_ADMIN_ROLE` |
> | Tags | `SUPPLY` |
> | Last called | 2026-11-16 |
> | Called by | `0x3520...0E8f` (EOA) |
> | Total calls | 6 🔄 |

> **Recent changes (showing last 5 of 6):**

> | # | Asset | Value | Set By | Date |
> |---|---|---|---|---|
> | 1 | USAT (TransparentUpgradeableProxy) | `—` | `0x3520...0E8f` (EOA) | 2026-11-16 |
> | 2 | RLUSD (StablecoinProxy) | `—` | `0x3520...0E8f` (EOA) | 2026-11-16 |
> | 3 | USDG (ERC1967Proxy) | `_tokenConfig={tokenType: 0, isActive: True, maxMintPerBlock: 200000000000000000000000000 (200,000,000.000000e18), maxRedeemPerBlock: 10000000000000000000000000 (10,000,000.000000e18)}` | `0x3B0A...1862` (Gnosis Safe 5/10) | 2026-05-10 |
> | 4 | MegaUSD | `_tokenConfig={tokenType: 0, isActive: True, maxMintPerBlock: 200000000000000000000000000 (200,000,000.000000e18), maxRedeemPerBlock: 10000000000000000000000000 (10,000,000.000000e18)}` | `0x3B0A...1862` (Gnosis Safe 5/10) | 2026-04-29 |
> | 5 | PYUSD (AdminUpgradeabilityProxy) | `_tokenConfig={tokenType: 0, isActive: True, maxMintPerBlock: 200000000000000000000000000 (200,000,000.000000e18), maxRedeemPerBlock: 10000000000000000000000000 (10,000,000.000000e18)}` | `0x3B0A...1862` (Gnosis Safe 5/10) | 2025-09-19 |

> **`mint`** 🔄 **ACTIVE** (397 changes)

> > ⚠️ This parameter has been changed **397 times** — monitor for unexpected modifications.

> | Field | Value |
> |---|---|
> | Setter | `mint(Order calldata order, Route calldata route, Signature calldata signature)` |
> | Gated by | `MINTER_ROLE` |
> | Tags | `SUPPLY` |
> | Last called | 2026-12-01 |
> | Called by | `0x515C...41A1` (EOA (EIP-7702 → 0x63c0c19a…)) |
> | Total calls | 397 🔄 |

> **Recent changes (showing last 5 of 397):**

> | # | Value | Set By | Date |
> |---|---|---|---|
> | 1 | `0x6FD5ffEe1220b0458c2114d6ce7fB4dE2BC8fEE6` | `0x515C...41A1` (EOA (EIP-7702 → 0x63c0c19a…)) | 2026-12-01 |
> | 2 | `0x7d69817Ea29244504c1A97B66E2C990F25DF7599` | `0x1288...729C` (EOA) | 2026-12-01 |
> | 3 | `0x950c886CC6B9d420455985c3D31090AA060e96C8` | `0x1288...729C` (EOA) | 2026-12-01 |
> | 4 | `0x64004ae464f49C30a188C34E01B0dC66c8bEb21E` | `0x515C...41A1` (EOA (EIP-7702 → 0x63c0c19a…)) | 2026-12-01 |
> | 5 | `0x0B23d23939A1731289EAA04f62BA1dd4Ecdd5c7d` | `0x515C...41A1` (EOA (EIP-7702 → 0x63c0c19a…)) | 2026-12-01 |

> **`mintWETH`** ❄️ **DORMANT** 🔴 **SILENT** *(no event)*

> > 🔴 **Silent setter** — no change event emitted. History reconstructed from calldata (txlist, Safe, Timelock, Governor); pre-governance eras may be missing.

> > This parameter has never been changed since deployment.

> | Field | Value |
> |---|---|
> | Setter | `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)` |
> | Gated by | `MINTER_ROLE` |
> | Tags | `SUPPLY` |
> | Last called | — |
> | Called by | — |
> | Total calls | 0 ❄️ |

> **`redeem`** 🔄 **ACTIVE** (564 changes)

> > ⚠️ This parameter has been changed **564 times** — monitor for unexpected modifications.

> | Field | Value |
> |---|---|
> | Setter | `redeem(Order calldata order, Signature calldata signature)` |
> | Gated by | `REDEEMER_ROLE` |
> | Tags | `SUPPLY` |
> | Last called | 2026-12-01 |
> | Called by | `0xc468...4CA6` (EOA) |
> | Total calls | 564 🔄 |

> **Recent changes (showing last 5 of 564):**

> | # | Value | Set By | Date |
> |---|---|---|---|
> | 1 | `0x03984DDEF40850bB9862Ec09037853630d7b6Ae4` | `0xc468...4CA6` (EOA) | 2026-12-01 |
> | 2 | `0x655a1B0124b39B2d7C7F62a99627a891faD93B7B` | `0xc468...4CA6` (EOA) | 2026-12-01 |
> | 3 | `0x6F1d2df2ACc5f2dA3167Ad1967b648207cfC63DB` | `0xf70d...dbEF` (EOA) | 2026-12-01 |
> | 4 | `0xcD992cFB025014C01EBc2f2311c3F87aA8411d9c` | `0x1288...729C` (EOA) | 2026-12-01 |
> | 5 | `0x6F1d2df2ACc5f2dA3167Ad1967b648207cfC63DB` | `0xf70d...dbEF` (EOA) | 2026-12-01 |

> **`removeCollateralManagerRole`** *(per-asset)* ❄️ **DORMANT** 🔴 **SILENT** *(no event)*

> > 🔴 **Silent setter** — no change event emitted. History reconstructed from calldata (txlist, Safe, Timelock, Governor); pre-governance eras may be missing.

> > This parameter has never been changed since deployment.

> | Field | Value |
> |---|---|
> | Setter | `removeCollateralManagerRole(address collateralManager)` |
> | Gated by | `GATEKEEPER_ROLE` |
> | Tags | `SUPPLY` `CONFIG` |
> | Last called | — |
> | Called by | — |
> | Total calls | 0 ❄️ |

> **`removeMinterRole`** *(per-asset)* ❄️ **DORMANT** 🔴 **SILENT** *(no event)*

> > 🔴 **Silent setter** — no change event emitted. History reconstructed from calldata (txlist, Safe, Timelock, Governor); pre-governance eras may be missing.

> > This parameter has never been changed since deployment.

> | Field | Value |
> |---|---|
> | Setter | `removeMinterRole(address minter)` |
> | Gated by | `GATEKEEPER_ROLE` |
> | Tags | `SUPPLY` `CONFIG` |
> | Last called | — |
> | Called by | — |
> | Total calls | 0 ❄️ |

> **`removeSupportedAsset`** *(per-asset)* 🔄 **ACTIVE** (6 changes)

> > ⚠️ **Over-counted history** — the 5 retained history rows resolve to only 2 distinct transaction(s), so some rows are duplicate records of the same call. Treat the change count as an upper bound.

> > ⚠️ This parameter has been changed **6 times** — monitor for unexpected modifications.

> | Field | Value |
> |---|---|
> | Setter | `removeSupportedAsset(address asset)` |
> | Gated by | `DEFAULT_ADMIN_ROLE` |
> | Tags | `SUPPLY` |
> | Last called | 2026-11-19 |
> | Called by | `0x3520...0E8f` (EOA) |
> | Total calls | 6 🔄 |

> **Recent changes (showing last 5 of 6):**

> | # | Asset | Value | Set By | Date |
> |---|---|---|---|---|
> | 1 | MegaUSD | `—` | `0x3520...0E8f` (EOA) | 2026-11-19 |
> | 2 | stETH (AppProxyUpgradeable) | `(Safe-mediated)` | `0x3B0A...1862` (Gnosis Safe 5/10) | 2024-06-25 |
> | 3 | Wrapped Ether | `(Safe-mediated)` | `0x3B0A...1862` (Gnosis Safe 5/10) | 2024-06-25 |
> | 4 | EOA | `(Safe-mediated)` | `0x3B0A...1862` (Gnosis Safe 5/10) | 2024-06-25 |
> | 5 | wBETH (FiatTokenProxy) | `(Safe-mediated)` | `0x3B0A...1862` (Gnosis Safe 5/10) | 2024-06-25 |

> **`transferToCustody`** *(per-asset)*

> | Field | Value |
> |---|---|
> | Setter | `transferToCustody(address wallet, address asset, uint128 amount)` |
> | Gated by | `COLLATERAL_MANAGER_ROLE` |
> | Tags | `SUPPLY` |
> | Last called | 2026-11-04 |
> | Called by | `0x3B0A...1862` (Gnosis Safe 5/10) |
> | Total calls | 4 |

> **Recent changes:**

> | # | Asset | Value | Set By | Date |
> |---|---|---|---|---|
> | 1 | EOA | `asset=0x6c3ea9036406852006290770BEdFcAbA0e23A0e8 · amount=50000000000000` | `0x3B0A...1862` (Gnosis Safe 5/10) | 2026-11-04 |
> | 2 | EOA | `asset=0xC139190F447e929f090Edeb554D95AbB8b18aC1C · amount=20000000000000000000000000 (20,000,000.000000e18)` | `0x3B0A...1862` (Gnosis Safe 5/10) | 2026-10-12 |
> | 3 | EOA | `asset=0xEc2AF1C8B110a61fD9C3Fa6a554a031Ca9943926 · amount=17916606000000000000000000 (17,916,606.000000e18)` | `0x3B0A...1862` (Gnosis Safe 5/10) | 2026-05-08 |
> | 4 | EOA | `asset=0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48 · amount=17997119000000` | `0x3B0A...1862` (Gnosis Safe 5/10) | 2025-02-04 |

> #### 📋 Tracked Whitelists

> **Supported Assets** `SUPPLY`
> Managed by: `DEFAULT_ADMIN_ROLE` · via `addSupportedAsset` / `removeSupportedAsset`

> **Current members (8):**

> | # | Address |
> |---|---|
> | 1 | `0xC139190F447e929f090Edeb554D95AbB8b18aC1C` (USDtb (TransparentUpgradeableProxy)) |
> | 2 | `0x6c3ea9036406852006290770BEdFcAbA0e23A0e8` (PYUSD (AdminUpgradeabilityProxy)) |
> | 3 | `0xe343167631d89B6Ffc58B88d6b7fB0228795491D` (USDG (ERC1967Proxy)) |
> | 4 | `0x8292Bb45bf1Ee4d140127049757C2E0fF06317eD` (RLUSD (StablecoinProxy)) |
> | 5 | `0x07041776f5007ACa2A54844F50503a18A72A8b68` (USAT (TransparentUpgradeableProxy)) |
> | 6 | `0x6B175474E89094C44Da98b954EedeAC495271d0F` (DAI (Dai)) |
> | 7 | `0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48` (USDC (FiatTokenProxy)) |
> | 8 | `0xdAC17F958D2ee523a2206206994597C13D831ec7` (USDT (TetherToken)) |

> **⚠️ Storage vs Event Discrepancies:**

> - ⚠️ `0x6B175474E89094C44Da98b954EedeAC495271d0F` active in storage but has no `addSupportedAsset` event — set via constructor
> - ⚠️ `0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48` active in storage but has no `addSupportedAsset` event — set via constructor
> - ⚠️ `0xdAC17F958D2ee523a2206206994597C13D831ec7` active in storage but has no `addSupportedAsset` event — set via constructor

> **Change history:**

> | Action | Address | Set By | Date |
> |---|---|---|---|
> | ➖ Removed | `0xEc2A...3926` | `0x3520...0E8f` | 2026-11-19 |
> | ➕ Added | `0x0704...8b68` (USAT (TransparentUpgradeableProxy)) | `0x3520...0E8f` | 2026-11-16 |
> | ➕ Added | `0x8292...17eD` (RLUSD (StablecoinProxy)) | `0x3520...0E8f` | 2026-11-16 |
> | ➕ Added | `0xe343...491D` (USDG (ERC1967Proxy)) | `0x3520...0E8f` | 2026-05-10 |
> | ➕ Added | `0xEc2A...3926` | `0x3520...0E8f` | 2026-04-29 |
> | ➕ Added | `0x6c3e...A0e8` (PYUSD (AdminUpgradeabilityProxy)) | `0x3520...0E8f` | 2025-09-19 |
> | ➕ Added | `0xC139...aC1C` (USDtb (TransparentUpgradeableProxy)) | `0x54D0...a471` | 2024-12-16 |
> | ➖ Removed | `0xEeee...EEeE` | `0x643D...7Ae4` | 2024-06-25 |
> | ➖ Removed | `0xa2E3...E2e1` | `0x643D...7Ae4` | 2024-06-25 |
> | ➖ Removed | `0xd5F7...ADfa` | `0x643D...7Ae4` | 2024-06-25 |
> | ➖ Removed | `0xae7a...fE84` | `0x643D...7Ae4` | 2024-06-25 |
> | ➖ Removed | `0xC02a...6Cc2` | `0x643D...7Ae4` | 2024-06-25 |

> **Custodian Addresses** `CONFIG`
> Managed by: `DEFAULT_ADMIN_ROLE` · via `addCustodianAddress` / `removeCustodianAddress`

> **Current members (6):**

> | # | Address |
> |---|---|
> | 1 | `0x8f0eE0393Eae7fc1638BD7860a3FEc6a663786AE` (EOA) |
> | 2 | `0x12FDB344e4D195fF6613D0f742a6E38344c8b455` (EOA) |
> | 3 | `0x32b24247cbcE7c17b0017A2159a9FA481f401b16` (EOA) |
> | 4 | `0x2d4d2A025b10C09BDbd794B4FCe4F7ea8C7d7bB4` (EOA) |
> | 5 | `0xAFBb1a7E9ddEf38D9bC4A220E702B18DAcaa2a62` (EOA) |
> | 6 | `0x1c3b25019eD4e4876E7Af7903cc3e1e23287C337` (EOA) |

> **Change history:**

> | Action | Address | Set By | Date |
> |---|---|---|---|
> | ➕ Added | `0x1c3b...C337` (EOA) | `0x3520...0E8f` | 2026-11-18 |
> | ➕ Added | `0xAFBb...2a62` (EOA) | `0x3520...0E8f` | 2026-04-28 |
> | ➕ Added | `0x2d4d...7bB4` (EOA) | `0x6689...550F` | 2024-09-05 |
> | ➕ Added | `0x32b2...1b16` (EOA) | `0x8dE5...8FaE` | 2024-06-21 |
> | ➕ Added | `0x12FD...b455` (EOA) | `0x8dE5...8FaE` | 2024-06-21 |
> | ➕ Added | `0x8f0e...86AE` (EOA) | `0x8dE5...8FaE` | 2024-06-21 |

> **Whitelisted Benefactors** 
> Managed by: `DEFAULT_ADMIN_ROLE` · via `addWhitelistedBenefactor` / `removeWhitelistedBenefactor`

> **Active count: 630** _(individual addresses omitted — user role)_

> **Change history (showing last 15 of 686):**

> | Action | Address | Set By | Date |
> |---|---|---|---|
> | ➕ Added | `0x8f78...9d2B` (EOA) | `0x3520...0E8f` | 2026-12-01 |
> | ➕ Added | `0xbeef...4E89` (BeaconProxy) | `0x3520...0E8f` | 2026-11-30 |
> | ➕ Added | `0x3482...9BCA` (EOA) | `0x3520...0E8f` | 2026-11-30 |
> | ➖ Removed | `0x1601...347E` | `0x3520...0E8f` | 2026-11-26 |
> | ➖ Removed | `0x07EF...8C08` | `0x3520...0E8f` | 2026-11-26 |
> | ➖ Removed | `0x611C...37c4` | `0x3520...0E8f` | 2026-11-26 |
> | ➖ Removed | `0x5d41...809C` (EOA) | `0x3520...0E8f` | 2026-11-26 |
> | ➖ Removed | `0x675f...cda5` | `0x3520...0E8f` | 2026-11-26 |
> | ➕ Added | `0x64e5...D3bc` (EOA) | `0x3520...0E8f` | 2026-11-26 |
> | ➕ Added | `0x0d6d...7bFa` (EOA) | `0x3520...0E8f` | 2026-11-26 |
> | ➕ Added | `0xe3F0...D1c5` (EOA) | `0x3520...0E8f` | 2026-11-26 |
> | ➕ Added | `0xDa51...Ba68` (EOA) | `0x3520...0E8f` | 2026-11-24 |
> | ➕ Added | `0x9018...A259` (SafeProxy) | `0x3520...0E8f` | 2026-11-24 |
> | ➕ Added | `0x9dc8...a175` (TransparentUpgradeableProxy) | `0x3520...0E8f` | 2026-11-20 |
> | ➕ Added | `0x5847...9C3F` (EOA) | `0x3520...0E8f` | 2026-11-20 |

---
## ⚡ Authority Concentration

The following addresses hold permissions across multiple contracts or roles in this dependency stack. Concentration of authority increases systemic risk — a single compromised key or colluding multisig can affect multiple systems.

### 🟢 `0x3B0AAf6e6fCd4a7cEEf8c92C32DFeA9E64dC1862` — Gnosis Safe 5/10
Controls **4 role(s)** across **1 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| EthenaTimelockController `0xE8Dc...7c94` | `CANCELLER_ROLE` | `cancel(bytes32 id)` | 2026-06-12 |
| EthenaTimelockController `0xE8Dc...7c94` | `WHITELISTED_EXECUTOR_ROLE` | `executeWhitelisted(address target, uint256 value, bytes calldata data)`, `executeWhitelistedBatch(address[] calldata targets, uint256[] calldata values, bytes[] calldata payloads)` | 2026-06-12 |
| EthenaTimelockController `0xE8Dc...7c94` | `EXECUTOR_ROLE` | `execute(address target, uint256 value, bytes calldata payload, bytes32 predecessor, bytes32 salt)`, `executeBatch(address[] calldata targets, uint256[] calldata values, bytes[] calldata payloads, bytes32 predecessor, bytes32 salt)` | 2026-06-12 |
| EthenaTimelockController `0xE8Dc...7c94` | `PROPOSER_ROLE` | `schedule(address target, uint256 value, bytes calldata data, bytes32 predecessor, bytes32 salt, uint256 delay)`, `scheduleBatch(address[] calldata targets, uint256[] calldata values, bytes[] calldata payloads, bytes32 predecessor, bytes32 salt, uint256 delay)` | 2026-06-12 |

### 🟢 `0xE8Dc0Fab349EA169283C48Ccfd09d797E6DB7c94` — TimelockController (1d)
Controls **3 role(s)** across **2 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| USDe `0x4c9E...68B3` | `owner()` | `setMinter(address newMinter)`, `transferOwnership(address newOwner)`, `acceptOwnership()` | — |
| EthenaMinting `0xe349...62D3` | `COLLATERAL_MANAGER_ROLE` | `transferToCustody(address wallet, address asset, uint128 amount)` | 2026-11-11 🆕 |
| EthenaMinting `0xe349...62D3` | `DEFAULT_ADMIN_ROLE` | `setGlobalMaxMintPerBlock(uint128 _globalMaxMintPerBlock)`, `setGlobalMaxRedeemPerBlock(uint128 _globalMaxRedeemPerBlock)`, `removeSupportedAsset(address asset)`, `removeCustodianAddress(address custodian)` +12 more | 2026-07-13 |

### 🔴 `0x03984DDEF40850bB9862Ec09037853630d7b6Ae4` — EOA
Controls **2 role(s)** across **1 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| EthenaMinting `0xe349...62D3` | `REDEEMER_ROLE` | `redeem(Order calldata order, Signature calldata signature)` | 2024-07-08 |
| EthenaMinting `0xe349...62D3` | `MINTER_ROLE` | `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)` | 2024-07-04 |

### 🔴 `0x0B23d23939A1731289EAA04f62BA1dd4Ecdd5c7d` — EOA
Controls **2 role(s)** across **1 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| EthenaMinting `0xe349...62D3` | `REDEEMER_ROLE` | `redeem(Order calldata order, Signature calldata signature)` | 2024-07-08 |
| EthenaMinting `0xe349...62D3` | `MINTER_ROLE` | `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)` | 2024-07-04 |

### 🔴 `0x24bE9948466FEcEB22A9B77b19e404F2119fb962` — EOA
Controls **2 role(s)** across **1 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| EthenaMinting `0xe349...62D3` | `REDEEMER_ROLE` | `redeem(Order calldata order, Signature calldata signature)` | 2024-07-08 |
| EthenaMinting `0xe349...62D3` | `MINTER_ROLE` | `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)` | 2024-07-04 |

### 🔴 `0x4d394F45dFaDef5522759c511702Db97690A5C12` — EOA
Controls **2 role(s)** across **1 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| EthenaMinting `0xe349...62D3` | `REDEEMER_ROLE` | `redeem(Order calldata order, Signature calldata signature)` | 2024-07-08 |
| EthenaMinting `0xe349...62D3` | `MINTER_ROLE` | `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)` | 2024-07-04 |

### 🔴 `0x57093ffEdC2F49Eb3a5A11b63C0f4Ca1B75C5CB7` — EOA
Controls **2 role(s)** across **1 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| EthenaMinting `0xe349...62D3` | `REDEEMER_ROLE` | `redeem(Order calldata order, Signature calldata signature)` | 2024-07-08 |
| EthenaMinting `0xe349...62D3` | `MINTER_ROLE` | `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)` | 2024-07-04 |

### 🔴 `0x57FefB75863cc64fECF11ac99d7A5b60EBE0080f` — EOA
Controls **2 role(s)** across **1 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| EthenaMinting `0xe349...62D3` | `REDEEMER_ROLE` | `redeem(Order calldata order, Signature calldata signature)` | 2024-07-08 |
| EthenaMinting `0xe349...62D3` | `MINTER_ROLE` | `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)` | 2024-07-04 |

### 🔴 `0x64004ae464f49C30a188C34E01B0dC66c8bEb21E` — EOA
Controls **2 role(s)** across **1 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| EthenaMinting `0xe349...62D3` | `REDEEMER_ROLE` | `redeem(Order calldata order, Signature calldata signature)` | 2024-07-08 |
| EthenaMinting `0xe349...62D3` | `MINTER_ROLE` | `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)` | 2024-07-04 |

### 🔴 `0x655a1B0124b39B2d7C7F62a99627a891faD93B7B` — EOA
Controls **2 role(s)** across **1 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| EthenaMinting `0xe349...62D3` | `REDEEMER_ROLE` | `redeem(Order calldata order, Signature calldata signature)` | 2024-07-08 |
| EthenaMinting `0xe349...62D3` | `MINTER_ROLE` | `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)` | 2024-07-04 |

### 🔴 `0x661Ca83074b8Ec630825D4604455325499F951a1` — EOA
Controls **2 role(s)** across **1 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| EthenaMinting `0xe349...62D3` | `REDEEMER_ROLE` | `redeem(Order calldata order, Signature calldata signature)` | 2024-07-08 |
| EthenaMinting `0xe349...62D3` | `MINTER_ROLE` | `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)` | 2024-07-04 |

### 🔴 `0x6F1d2df2ACc5f2dA3167Ad1967b648207cfC63DB` — EOA
Controls **2 role(s)** across **1 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| EthenaMinting `0xe349...62D3` | `REDEEMER_ROLE` | `redeem(Order calldata order, Signature calldata signature)` | 2024-07-08 |
| EthenaMinting `0xe349...62D3` | `MINTER_ROLE` | `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)` | 2024-07-04 |

### 🔴 `0x6FD5ffEe1220b0458c2114d6ce7fB4dE2BC8fEE6` — EOA
Controls **2 role(s)** across **1 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| EthenaMinting `0xe349...62D3` | `REDEEMER_ROLE` | `redeem(Order calldata order, Signature calldata signature)` | 2024-07-08 |
| EthenaMinting `0xe349...62D3` | `MINTER_ROLE` | `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)` | 2024-07-04 |

### 🔴 `0x71C95AAA22696d745E378486b769eE47cA23797c` — EOA
Controls **2 role(s)** across **1 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| EthenaMinting `0xe349...62D3` | `REDEEMER_ROLE` | `redeem(Order calldata order, Signature calldata signature)` | 2024-07-08 |
| EthenaMinting `0xe349...62D3` | `MINTER_ROLE` | `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)` | 2024-07-04 |

### 🔴 `0x7d69817Ea29244504c1A97B66E2C990F25DF7599` — EOA
Controls **2 role(s)** across **1 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| EthenaMinting `0xe349...62D3` | `REDEEMER_ROLE` | `redeem(Order calldata order, Signature calldata signature)` | 2024-07-08 |
| EthenaMinting `0xe349...62D3` | `MINTER_ROLE` | `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)` | 2024-07-04 |

### 🔴 `0x950c886CC6B9d420455985c3D31090AA060e96C8` — EOA
Controls **2 role(s)** across **1 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| EthenaMinting `0xe349...62D3` | `REDEEMER_ROLE` | `redeem(Order calldata order, Signature calldata signature)` | 2024-07-08 |
| EthenaMinting `0xe349...62D3` | `MINTER_ROLE` | `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)` | 2024-07-04 |

### 🔴 `0x9b6889199627f78470EA230cC7Df974239e0a5e5` — EOA
Controls **2 role(s)** across **1 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| EthenaMinting `0xe349...62D3` | `REDEEMER_ROLE` | `redeem(Order calldata order, Signature calldata signature)` | 2024-07-08 |
| EthenaMinting `0xe349...62D3` | `MINTER_ROLE` | `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)` | 2024-07-04 |

### 🔴 `0xA22C29b20f9Be2C809979Ed606b24Fe5286AC8F2` — EOA
Controls **2 role(s)** across **1 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| EthenaMinting `0xe349...62D3` | `REDEEMER_ROLE` | `redeem(Order calldata order, Signature calldata signature)` | 2024-07-08 |
| EthenaMinting `0xe349...62D3` | `MINTER_ROLE` | `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)` | 2024-07-04 |

### 🔴 `0xD0899998CCEB5B3df5cdcFaAdd43e53B8e1d553e` — EOA
Controls **2 role(s)** across **1 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| EthenaMinting `0xe349...62D3` | `REDEEMER_ROLE` | `redeem(Order calldata order, Signature calldata signature)` | 2024-07-08 |
| EthenaMinting `0xe349...62D3` | `MINTER_ROLE` | `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)` | 2024-07-04 |

### 🔴 `0xb229D6dB056750E22499191156Bf4c3654DF3826` — EOA
Controls **2 role(s)** across **1 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| EthenaMinting `0xe349...62D3` | `REDEEMER_ROLE` | `redeem(Order calldata order, Signature calldata signature)` | 2024-07-08 |
| EthenaMinting `0xe349...62D3` | `MINTER_ROLE` | `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)` | 2024-07-04 |

### 🔴 `0xc3309fDDFC8297c39A38d5D872a37222f98DAd37` — EOA
Controls **2 role(s)** across **1 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| EthenaMinting `0xe349...62D3` | `REDEEMER_ROLE` | `redeem(Order calldata order, Signature calldata signature)` | 2024-07-08 |
| EthenaMinting `0xe349...62D3` | `MINTER_ROLE` | `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)` | 2024-07-04 |

### 🔴 `0xcD992cFB025014C01EBc2f2311c3F87aA8411d9c` — EOA
Controls **2 role(s)** across **1 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| EthenaMinting `0xe349...62D3` | `REDEEMER_ROLE` | `redeem(Order calldata order, Signature calldata signature)` | 2024-07-08 |
| EthenaMinting `0xe349...62D3` | `MINTER_ROLE` | `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)` | 2024-07-04 |


---
## ⛔ Sanctions Screening

| Source | Status |
|---|---|
| OFAC SDN | ✅ OFAC SDN screened (127 ETH addresses, cache: 2026-12-01) |
| Chainalysis | — Chainalysis not configured (no API key) |
| **Result** | 723 addresses screened · ✅ 0 flagged |

---
## EOA Exposure Summary

The following roles are held by EOAs:

- **EthenaTimelockController** → `EXECUTOR_ROLE` held by EOA `0x352040dC5F272563A2d6e0eF7ABcd567A7440E8f`
  Functions: `execute(address target, uint256 value, bytes calldata payload, bytes32 predecessor, bytes32 salt)`, `executeBatch(address[] calldata targets, uint256[] calldata values, bytes[] calldata payloads, bytes32 predecessor, bytes32 salt)`
- **EthenaMinting** → `GATEKEEPER_ROLE` held by EOA `0x0F566cC38677239Bed459047065925654b6d5BD9`
  Functions: `disableMintRedeem()`, `removeMinterRole(address minter)`, `removeRedeemerRole(address redeemer)`
- **EthenaMinting** → `GATEKEEPER_ROLE` held by EOA `0x496011675b197CC136B48BC19D848FE26D3a8996`
  Functions: `disableMintRedeem()`, `removeMinterRole(address minter)`, `removeRedeemerRole(address redeemer)`
- **EthenaMinting** → `GATEKEEPER_ROLE` held by EOA `0xAB9110d36B030bAe812CD3BB7B9dE805A64AA7dC`
  Functions: `disableMintRedeem()`, `removeMinterRole(address minter)`, `removeRedeemerRole(address redeemer)`
- **EthenaMinting** → `GATEKEEPER_ROLE` held by EOA `0xb6ECaE7413A3E78a3e10f15aFE3066e79566CCA3`
  Functions: `disableMintRedeem()`, `removeMinterRole(address minter)`, `removeRedeemerRole(address redeemer)`
- **EthenaMinting** → `REDEEMER_ROLE` held by EOA `0x03984DDEF40850bB9862Ec09037853630d7b6Ae4`
  Functions: `redeem(Order calldata order, Signature calldata signature)`
- **EthenaMinting** → `REDEEMER_ROLE` held by EOA `0x0B23d23939A1731289EAA04f62BA1dd4Ecdd5c7d`
  Functions: `redeem(Order calldata order, Signature calldata signature)`
- **EthenaMinting** → `REDEEMER_ROLE` held by EOA `0x24bE9948466FEcEB22A9B77b19e404F2119fb962`
  Functions: `redeem(Order calldata order, Signature calldata signature)`
- **EthenaMinting** → `REDEEMER_ROLE` held by EOA `0x4d394F45dFaDef5522759c511702Db97690A5C12`
  Functions: `redeem(Order calldata order, Signature calldata signature)`
- **EthenaMinting** → `REDEEMER_ROLE` held by EOA `0x57093ffEdC2F49Eb3a5A11b63C0f4Ca1B75C5CB7`
  Functions: `redeem(Order calldata order, Signature calldata signature)`
- **EthenaMinting** → `REDEEMER_ROLE` held by EOA `0x57FefB75863cc64fECF11ac99d7A5b60EBE0080f`
  Functions: `redeem(Order calldata order, Signature calldata signature)`
- **EthenaMinting** → `REDEEMER_ROLE` held by EOA `0x64004ae464f49C30a188C34E01B0dC66c8bEb21E`
  Functions: `redeem(Order calldata order, Signature calldata signature)`
- **EthenaMinting** → `REDEEMER_ROLE` held by EOA `0x655a1B0124b39B2d7C7F62a99627a891faD93B7B`
  Functions: `redeem(Order calldata order, Signature calldata signature)`
- **EthenaMinting** → `REDEEMER_ROLE` held by EOA `0x661Ca83074b8Ec630825D4604455325499F951a1`
  Functions: `redeem(Order calldata order, Signature calldata signature)`
- **EthenaMinting** → `REDEEMER_ROLE` held by EOA `0x6F1d2df2ACc5f2dA3167Ad1967b648207cfC63DB`
  Functions: `redeem(Order calldata order, Signature calldata signature)`
- **EthenaMinting** → `REDEEMER_ROLE` held by EOA `0x6FD5ffEe1220b0458c2114d6ce7fB4dE2BC8fEE6`
  Functions: `redeem(Order calldata order, Signature calldata signature)`
- **EthenaMinting** → `REDEEMER_ROLE` held by EOA `0x71C95AAA22696d745E378486b769eE47cA23797c`
  Functions: `redeem(Order calldata order, Signature calldata signature)`
- **EthenaMinting** → `REDEEMER_ROLE` held by EOA `0x7d69817Ea29244504c1A97B66E2C990F25DF7599`
  Functions: `redeem(Order calldata order, Signature calldata signature)`
- **EthenaMinting** → `REDEEMER_ROLE` held by EOA `0x950c886CC6B9d420455985c3D31090AA060e96C8`
  Functions: `redeem(Order calldata order, Signature calldata signature)`
- **EthenaMinting** → `REDEEMER_ROLE` held by EOA `0x9b6889199627f78470EA230cC7Df974239e0a5e5`
  Functions: `redeem(Order calldata order, Signature calldata signature)`
- **EthenaMinting** → `REDEEMER_ROLE` held by EOA `0xA22C29b20f9Be2C809979Ed606b24Fe5286AC8F2`
  Functions: `redeem(Order calldata order, Signature calldata signature)`
- **EthenaMinting** → `REDEEMER_ROLE` held by EOA `0xD0899998CCEB5B3df5cdcFaAdd43e53B8e1d553e`
  Functions: `redeem(Order calldata order, Signature calldata signature)`
- **EthenaMinting** → `REDEEMER_ROLE` held by EOA `0xb229D6dB056750E22499191156Bf4c3654DF3826`
  Functions: `redeem(Order calldata order, Signature calldata signature)`
- **EthenaMinting** → `REDEEMER_ROLE` held by EOA `0xc3309fDDFC8297c39A38d5D872a37222f98DAd37`
  Functions: `redeem(Order calldata order, Signature calldata signature)`
- **EthenaMinting** → `REDEEMER_ROLE` held by EOA `0xcD992cFB025014C01EBc2f2311c3F87aA8411d9c`
  Functions: `redeem(Order calldata order, Signature calldata signature)`
- **EthenaMinting** → `MINTER_ROLE` held by EOA `0x03984DDEF40850bB9862Ec09037853630d7b6Ae4`
  Functions: `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)`
- **EthenaMinting** → `MINTER_ROLE` held by EOA `0x0B23d23939A1731289EAA04f62BA1dd4Ecdd5c7d`
  Functions: `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)`
- **EthenaMinting** → `MINTER_ROLE` held by EOA `0x24bE9948466FEcEB22A9B77b19e404F2119fb962`
  Functions: `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)`
- **EthenaMinting** → `MINTER_ROLE` held by EOA `0x4d394F45dFaDef5522759c511702Db97690A5C12`
  Functions: `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)`
- **EthenaMinting** → `MINTER_ROLE` held by EOA `0x57093ffEdC2F49Eb3a5A11b63C0f4Ca1B75C5CB7`
  Functions: `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)`
- **EthenaMinting** → `MINTER_ROLE` held by EOA `0x57FefB75863cc64fECF11ac99d7A5b60EBE0080f`
  Functions: `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)`
- **EthenaMinting** → `MINTER_ROLE` held by EOA `0x64004ae464f49C30a188C34E01B0dC66c8bEb21E`
  Functions: `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)`
- **EthenaMinting** → `MINTER_ROLE` held by EOA `0x655a1B0124b39B2d7C7F62a99627a891faD93B7B`
  Functions: `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)`
- **EthenaMinting** → `MINTER_ROLE` held by EOA `0x661Ca83074b8Ec630825D4604455325499F951a1`
  Functions: `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)`
- **EthenaMinting** → `MINTER_ROLE` held by EOA `0x6F1d2df2ACc5f2dA3167Ad1967b648207cfC63DB`
  Functions: `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)`
- **EthenaMinting** → `MINTER_ROLE` held by EOA `0x6FD5ffEe1220b0458c2114d6ce7fB4dE2BC8fEE6`
  Functions: `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)`
- **EthenaMinting** → `MINTER_ROLE` held by EOA `0x71C95AAA22696d745E378486b769eE47cA23797c`
  Functions: `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)`
- **EthenaMinting** → `MINTER_ROLE` held by EOA `0x7d69817Ea29244504c1A97B66E2C990F25DF7599`
  Functions: `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)`
- **EthenaMinting** → `MINTER_ROLE` held by EOA `0x950c886CC6B9d420455985c3D31090AA060e96C8`
  Functions: `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)`
- **EthenaMinting** → `MINTER_ROLE` held by EOA `0x9b6889199627f78470EA230cC7Df974239e0a5e5`
  Functions: `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)`
- **EthenaMinting** → `MINTER_ROLE` held by EOA `0xA22C29b20f9Be2C809979Ed606b24Fe5286AC8F2`
  Functions: `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)`
- **EthenaMinting** → `MINTER_ROLE` held by EOA `0xD0899998CCEB5B3df5cdcFaAdd43e53B8e1d553e`
  Functions: `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)`
- **EthenaMinting** → `MINTER_ROLE` held by EOA `0xb229D6dB056750E22499191156Bf4c3654DF3826`
  Functions: `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)`
- **EthenaMinting** → `MINTER_ROLE` held by EOA `0xc3309fDDFC8297c39A38d5D872a37222f98DAd37`
  Functions: `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)`
- **EthenaMinting** → `MINTER_ROLE` held by EOA `0xcD992cFB025014C01EBc2f2311c3F87aA8411d9c`
  Functions: `mint(Order calldata order, Route calldata route, Signature calldata signature)`, `mintWETH(Order calldata order, Route calldata route, Signature calldata signature)`

---
## ✅ Scan Integrity

No issues detected. All block ranges covered, source and ABI resolved for all contracts.
