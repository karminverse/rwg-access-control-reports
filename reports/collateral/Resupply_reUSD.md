# Trustfall — Access Control Report — Resupply USD (reUSD)

| Field | Value |
|---|---|
| Contract | `0x57aB1E0003F623289CD798B1824Be09a793e4Bec` |
| Token | Resupply USD (reUSD) |
| Name | Stablecoin |
| Chain | Ethereum |
| Proxy Status | ✅ No |
| OZ AccessControl | ❌ No |
| Ownable | ✅ Yes |
| Pausable | — |
| ERC-4626 Vault | — |
| Control Surface | ⚠️ Hybrid — 1 off-chain dependency (governance) |
| Scan Integrity | ⚠️ **4 issue(s) — see Scan Integrity section** |
| Report Date | 2026-12-21 18:48 UTC |

### Surface Summary

| Field | Value |
|---|---:|
| Contracts | 23 |
| Role slots | 123 |
| Privileged Fns | 157 |
| EOA Holders | 0 |
| Critical Roles | 3 ⚠️ |

## Changes Since Last Scan

> Comparing **2026-12-14T20:05:36Z** (block 26630616) → **2026-12-21T18:41:31Z** (block 26680491).

### Contracts in scan
- ➖ `0x26de78…9ee1` left the scan
- ➖ `0x4f95c5…d87c` left the scan
- ➖ `0x860cc7…7857` left the scan
- ➖ `0xad0e1b…ed8f` left the scan
- ➖ `0xb898ad…e503` left the scan
- ➖ `0xbbbbbb…ffcb` left the scan
- ➖ `0xcba28b…9afa` left the scan
- ➖ `0xf292eb…5978` left the scan
- ➖ `0xffffff…3937` left the scan

### Roles
- ➖ Role `CORE()` no longer surfaced (`0x3f7c15…7e40`)
- ➖ Role `convexBooster()` no longer surfaced (`0x3f7c15…7e40`)
- ➖ Role `crvUsd()` no longer surfaced (`0x3f7c15…7e40`)
- ➖ Role `crvUsdFlashLender()` no longer surfaced (`0x3f7c15…7e40`)
- ➖ Role `crvUsdFrxUsdPool()` no longer surfaced (`0x3f7c15…7e40`)
- ➖ Role `frxUsd()` no longer surfaced (`0x3f7c15…7e40`)
- ➖ Role `frxUsdCustodian()` no longer surfaced (`0x3f7c15…7e40`)
- ➖ Role `frxusdSfrxusdPool()` no longer surfaced (`0x3f7c15…7e40`)
- ➖ Role `manager()` no longer surfaced (`0x3f7c15…7e40`)
- ➖ Role `morpho()` no longer surfaced (`0x3f7c15…7e40`)
- ➖ Role `owner()` no longer surfaced (`0x3f7c15…7e40`)
- ➖ Role `registry()` no longer surfaced (`0x3f7c15…7e40`)
- ➖ Role `reusd()` no longer surfaced (`0x3f7c15…7e40`)
- ➖ Role `reusdScrvPool()` no longer surfaced (`0x3f7c15…7e40`)
- ➖ Role `reusdSfrxPool()` no longer surfaced (`0x3f7c15…7e40`)
- ➖ Role `sCrvUsd()` no longer surfaced (`0x3f7c15…7e40`)
- ➖ Role `sFrxUsd()` no longer surfaced (`0x3f7c15…7e40`)
- ➖ Role `treasury()` no longer surfaced (`0x3f7c15…7e40`)
- ➖ Role `usdc()` no longer surfaced (`0x3f7c15…7e40`)
- ➖ Role `ON_RECEIPT_PRIMARY_ORDER_ADDRESS()` no longer surfaced (`0x4f95c5…d87c`)
- ➖ Role `WTGXX_CUSTODIAN_MAINNET()` no longer surfaced (`0x4f95c5…d87c`)
- ➖ Role `WTGXX_MAINNET()` no longer surfaced (`0x4f95c5…d87c`)
- ➖ Role `custodianTkn()` no longer surfaced (`0x4f95c5…d87c`)
- ➖ Role `frxUSD()` no longer surfaced (`0x4f95c5…d87c`)
- ➖ Role `owner()` no longer surfaced (`0x4f95c5…d87c`)
- ➖ Role `pendingOwner()` no longer surfaced (`0x4f95c5…d87c`)
- ➖ Role `proxyAdmin()` no longer surfaced (`0x4f95c5…d87c`)
- ➖ Role `upgradeability (TransparentUpgradeable)` no longer surfaced (`0x4f95c5…d87c`)
- ➖ Role `custodianTkn()` no longer surfaced (`0x860cc7…7857`)
- ➖ Role `frxUSD()` no longer surfaced (`0x860cc7…7857`)
- ➖ Role `owner()` no longer surfaced (`0x860cc7…7857`)
- ➖ Role `pendingOwner()` no longer surfaced (`0x860cc7…7857`)
- ➖ Role `proxyAdmin()` no longer surfaced (`0x860cc7…7857`)
- ➖ Role `upgradeability (TransparentUpgradeable)` no longer surfaced (`0x860cc7…7857`)
- ➖ Role `Safe Owners (1/2 required)` no longer surfaced (`0xad0e1b…ed8f`)
- ➖ Role `admin()` no longer surfaced (`0xb898ad…e503`)
- ➖ Role `irm()` no longer surfaced (`0xbbbbbb…ffcb`)
- ➖ Role `owner()` no longer surfaced (`0xbbbbbb…ffcb`)
- ➖ Role `Safe Owners (6/10 required)` no longer surfaced (`0xcba28b…9afa`)
- ➖ Role `Safe Owners (4/7 required)` no longer surfaced (`0xffffff…3937`)
- 🔄 `upgradeability (UUPS)` on **ERC1967Proxy** (`0x3f7c15…7e40`)
    - member ➕ `UNKNOWN — could not resolve`
    - member ➖ `0xc07e00…0a7d`

### Parameters
- ➖ Parameter `setApprovedCaller(address _caller, bool _status)` no longer surfaced (`0x3f7c15…7e40`)
- ➖ Parameter `setManager(address _manager)` no longer surfaced (`0x3f7c15…7e40`)
- ➖ Parameter `deposit(uint256 _assetsIn, address _receiver)` no longer surfaced (`0x4f95c5…d87c`)
- ➖ Parameter `mint(uint256 _sharesOut, address _receiver)` no longer surfaced (`0x4f95c5…d87c`)
- ➖ Parameter `redeemWtgxx(uint256 amountWtgxx)` no longer surfaced (`0x4f95c5…d87c`)
- ➖ Parameter `setApprovedOperator(address _operator, bool _status)` no longer surfaced (`0x4f95c5…d87c`)
- ➖ Parameter `setMinAfterShuffle(uint256 _minAfterShuffle)` no longer surfaced (`0x4f95c5…d87c`)
- ➖ Parameter `setMintCap(uint256 _mintCap)` no longer surfaced (`0x4f95c5…d87c`)
- ➖ Parameter `setMintRedeemFee(uint256 _mintFee, uint _redeemFee)` no longer surfaced (`0x4f95c5…d87c`)
- ➖ Parameter `deposit(uint256 _assetsIn, address _receiver)` no longer surfaced (`0x860cc7…7857`)
- ➖ Parameter `mint(uint256 _sharesOut, address _receiver)` no longer surfaced (`0x860cc7…7857`)
- ➖ Parameter `setApprovedOperator(address _operator, bool _status)` no longer surfaced (`0x860cc7…7857`)
- ➖ Parameter `setMinAfterShuffle(uint256 _minAfterShuffle)` no longer surfaced (`0x860cc7…7857`)
- ➖ Parameter `setMintCap(uint256 _mintCap)` no longer surfaced (`0x860cc7…7857`)
- ➖ Parameter `setMintRedeemFee(uint256 _mintFee, uint _redeemFee)` no longer surfaced (`0x860cc7…7857`)
- ➖ Parameter `changeThreshold(uint256)` no longer surfaced (`0xad0e1b…ed8f`)
- ➖ Parameter `MAXIMUM_DELAY` no longer surfaced (`0xb898ad…e503`)
- ➖ Parameter `MINIMUM_DELAY` no longer surfaced (`0xb898ad…e503`)
- ➖ Parameter `setFeeRecipient(address newFeeRecipient)` no longer surfaced (`0xbbbbbb…ffcb`)
- ➖ Parameter `setOwner(address newOwner)` no longer surfaced (`0xbbbbbb…ffcb`)
- ➖ Parameter `changeThreshold(uint256)` no longer surfaced (`0xcba28b…9afa`)
- ➖ Parameter `changeThreshold(uint256)` no longer surfaced (`0xffffff…3937`)

### Proxy / implementation
- 🔄 **ERC1967Proxy** (`0x3f7c15…7e40`)
    - implementation: `0x6b7cde3f1bced8e4cb7150ba47e20be71436d8a4` → `0x79fd322a6619292bc08ac0b3b58b593ff4fec51f`
    - upgradability: `upgradable` → `locked`
    - impl_codehash: `35b5cb7835c89ad0fa435264436e0794f7ca42728456586f9fa9e4bd368e97ff` → `762d5d35d1152b13c34113bfd25359b7a7e7a12125fa4e440bcfd4a61ee89aa8`

### Analyst Focus Areas
- ➕ New: CRITICAL::Observed: unknown upgrade controller on ERC1967Proxy
- ➕ New: CRITICAL::Observed: upgrade path has no timelock on ERC1967Proxy
- ➕ New: HIGH::11 No-Timelock-in-admin-chain supply finding(s) across 6 contract(s)
- ➕ New: HIGH::2 volatile parameter(s) observed across 1 contract(s) (≥5 historical changes each)
- ➕ New: HIGH::Observed: 19 role(s) with supply-altering capability
- ➕ New: HIGH::Observed: supply authority chain on EmissionsController
- ➕ New: HIGH::Observed: supply authority chain on GovToken
- ➕ New: HIGH::Observed: upgrade altered privileged surface on ERC1967Proxy
- ➕ New: LOW::Observed: contract upgraded to immutable on ERC1967Proxy
- ➖ Resolved (no longer surfaced): CRITICAL::Observed: upgrade path has no timelock on RedemptionOperator
- ➖ Resolved (no longer surfaced): CRITICAL::Observed: upgrade surfaced new inflationary/upgrade authority on FrxUSDCustodianUsdc
- ➖ Resolved (no longer surfaced): CRITICAL::Observed: upgrade surfaced new inflationary/upgrade authority on FrxUSDCustodianWithReceiver
- ➖ Resolved (no longer surfaced): HIGH::16 No-Timelock-in-admin-chain supply finding(s) across 8 contract(s)
- ➖ Resolved (no longer surfaced): HIGH::4 volatile parameter(s) observed across 2 contract(s) (≥5 historical changes each)
- ➖ Resolved (no longer surfaced): HIGH::No Timelock in admin chain: `WTGXX_CUSTODIAN_MAINNET()` on FrxUSDCustodianUsdc
- ➖ Resolved (no longer surfaced): HIGH::No Timelock in admin chain: `frxUSD()` on FrxUSDCustodianUsdc
- ➖ Resolved (no longer surfaced): HIGH::No Timelock in admin chain: `frxUSD()` on FrxUSDCustodianWithReceiver
- ➖ Resolved (no longer surfaced): HIGH::No Timelock in admin chain: `owner()` on FrxUSDCustodianUsdc
- ➖ Resolved (no longer surfaced): HIGH::No Timelock in admin chain: `owner()` on FrxUSDCustodianWithReceiver
- ➖ Resolved (no longer surfaced): HIGH::Observed: 24 role(s) with supply-altering capability
- ➖ Resolved (no longer surfaced): HIGH::Observed: supply authority chain on FrxUSDCustodianWithReceiver
- ➖ Resolved (no longer surfaced): HIGH::Observed: supply authority chain on GnosisSafeL2
- ➖ Resolved (no longer surfaced): HIGH::Observed: volatile parameter `mintCap` on FrxUSDCustodianUsdc
- ➖ Resolved (no longer surfaced): HIGH::Observed: volatile parameter `mint` on FrxUSDCustodianUsdc
- ➖ Resolved (no longer surfaced): HIGH::`WTGXX_CUSTODIAN_MAINNET()` on FrxUSDCustodianUsdc
- ➖ Resolved (no longer surfaced): HIGH::`frxUSD()` on FrxUSDCustodianUsdc
- ➖ Resolved (no longer surfaced): HIGH::`frxUSD()` on FrxUSDCustodianWithReceiver
- ➖ Resolved (no longer surfaced): HIGH::`owner()` on FrxUSDCustodianUsdc
- ➖ Resolved (no longer surfaced): HIGH::`owner()` on FrxUSDCustodianWithReceiver


## 📋 Protocol Context

> *From protocol profile: Resupply Finance / Resupply_reUSD (Stablecoin)*

<details>
<summary><strong>Architecture</strong></summary>

- **Architectural shape:** reUSD is a CDP stablecoin — users post yield-bearing lending-market shares (Curve Lend crvUSD, Fraxlend frxUSD) into one of 19 `ResupplyPair` markets and borrow reUSD against them, up to a per-market debt ceiling. Governance is the Prisma Core/Voter pattern: one Core ownership hub, reached either through a slow ~8-day RSUP vote or through instant operator grants. Supply is bounded market-by-market (aggregate ceiling ~634.9M reUSD, ~32.1M live). The load-bearing fact for a lender: this entire slow-governance model is subordinate to a single 3-of-5 ops Safe that holds instant, un-timelocked Core authority. Otherwise fully on-chain — the one off-chain unknown is whether that Safe's 5 signers are genuinely independent (4 of the 5 are unidentified), which cannot be observed on-chain and, unlike a timelocked multisig, has no on-chain buffer or recovery behind it.
- **What reUSD is:** a non-proxy ERC-20 (`Stablecoin.sol`, inheriting LayerZero's `OFT`) minted by borrowing against collateral (and, secondarily, by fee accrual — see below). `mint()` is gated `operators[msg.sender] || msg.sender==owner()`; the SOLE operator ever set is `ResupplyRegistry` and `owner()` is the `Core` hub. No CDP pair holds direct mint rights — every mint routes through the Registry, so the Registry (and Core above it) is the one supply chokepoint to watch.
- **Mint mechanism:** reUSD is minted through the Registry, which itself enforces ONE gate — the caller must be a REGISTERED pair (`Registry.addPair`, onlyOwner=Core). The second gate is enforced pair-side on the borrow path: the mint must keep the market within its `borrowLimit` debt ceiling (plus maxLTV and collateral-oracle solvency). Each pair mints via two permissionless paths — user `borrow()`/`leveragedPosition()` (borrowLimit-bounded), and `withdrawFees()`, which mints accrued interest and fees as NEW reUSD to the FeeDeposit. Note the fee path is NOT borrowLimit-bounded, so it mints on top of the debt-ceiling total.
- **Supply cap:** reUSD supply is capped market-by-market. 19 registered markets (10 active) carry an aggregate `borrowLimit` of ~634.9M reUSD — the true maximum mint capacity — against ~32.1M borrowed (~5% utilized). A market's ceiling is Core-settable directly (8-day Voter path) or ramped UP-ONLY over >=7 days via `BorrowLimitController`; a new mint-capable market requires `Registry.addPair` (8-day). The highest-leverage lever in the deployer trio is `ResupplyPairDeployer.setCreationCode`, which sets the bytecode template for ALL future markets. Treat the sum of per-market borrowLimits as the ceiling on borrow-driven supply (fee accrual via `withdrawFees` mints a smaller amount on top, outside that cap).
- **Governance:** the Prisma Core/Voter model. `Core.execute` is the universal privileged-action dispatcher and carries ZERO delay of its own; the only slow path is the RSUP-vote `Voter` — create (>=1% weight) -> 7-day vote (30% quorum) -> 1-day executionDelay -> permissionless execute inside an 8-to-21-day window (24 proposals, 23 executed, 0 ever cancelled). The real timelock is therefore NOT the Voter's 8-day machinery but whatever operator grants exist — and since NO AuthHook is set on this deployment, all 24 live operator grants execute instantly. Governance is fully on-chain (no Snapshot; Discourse forum only).
- **Governance veto:** a fast-veto DOES exist — the Guardian holds live wildcard Core operator grants for `cancelProposal`, `updateProposalDescription` and `setMinTimeBetweenProposals`, so a passed proposal can be cancelled in one tx. The gap is not a missing canceller but LACK OF INDEPENDENCE: the Guardian resolves to the SAME 3-of-5 ops Safe that holds setVoter, so veto power and capture power share one custody. The delay levers (executionDelay / votingPeriod / quorum) carry no operator grant and stay voter-only; all three veto grants are historically UNUSED.
- **The instant fast-path:** the 3-of-5 ops Safe (0xfe11a5009f…) holds a live, hookless Core operator grant for `setVoter(address)` — it can reassign the DAO governor to an address it controls in ONE multisig tx, then arbitrary-execute Core (including `reUSD.setOperator` to add itself as a minter, or a direct `reUSD.mint` since Core owns the token) with no vote and no timelock. This Safe has historically BEEN the voter. It is the single most dangerous authority-topology finding in the profile (critical_parameters #1); the only mitigants are the 3-of-5 quorum and the fact that there is no on-chain recovery once it fires.
- **Upgrade path:** `UpgradeOperator` lets its manager (the SAME 3-of-5 ops Safe) instantly `upgradeToAndCall` exactly two UUPS proxies — `GuardianUpgradeable` and `RedemptionOperator`, both sitting on reUSD's pause and redemption surfaces — with zero on-chain delay or review window. A third UUPS proxy, `TreasuryManager`, has NO such grant and can only be upgraded via the slow 8-day Voter path.
- **Emergency controls:** the Guardian (`onlyGuardian` == the 3-of-5 ops Safe) can `pauseAllPairs`/`pausePair` — which zeroes borrowLimit to freeze NEW mint across all markets but never blocks repay, redeem, or liquidate, so collateral is NEVER trapped — plus gate redemption, freeze InsurancePool exits, veto proposals, and repoint UNGUARDED registry keys. The two most dangerous keys, `REUSD_ORACLE` and `VOTER`, sit on the `guardedRegistryKeys` allowlist and only Core can un-guard them.
- **Oracle layer:** reUSD's canonical peg price is the FULLY IMMUTABLE `ReusdOracle` (zero setters) — a Curve reUSD/scrvUSD pool EMA floored at 1 − the redemption fee (~0.99 at the current 1%, so the floor moves with `baseRedemptionFee`) — selected by the guarded `REUSD_ORACLE` registry key (Core-only, 8-day, no fast grant). Per-PAIR collateral oracles are separate and Core-settable (8-day); the live default `BasicVaultOracle` is a bare `IERC4626.convertToAssets` read with only an UPPER bound, no lower bound or TWAP — the exact ERC-4626 exchange-rate class exploited in June 2025. Note two instant single-actor bypasses of the oracle guard, both the 3-of-5 Safe: setVoter, and a hostile GuardianUpgradeable upgrade that drops the guard check then repoints the key.
- **Peg defense:** `RedemptionHandler` is reUSD's only PROTOCOL-DRIVEN burn path outside liquidation — it has no mint, and the token's own `Stablecoin.burn()` is a separate permissionless holder self-burn. `redeemFromPair` is permissionless only when reUSD trades below ~0.985 (peg guard active by default); above that it is restricted to the `RedemptionOperator` arb proxy. Core can disable the permissionless guard entirely — INSTANT via a live Guardian wildcard grant — or raise the base redemption fee up to 100% (8-day), which would make redemption worthless.
- **Bad-debt backstop:** the `InsurancePool` holds reUSD deposits as first-loss capital; on CDP bad debt the `LiquidationHandler` burns pool reUSD (`burnAssets`) down to a `minimumHeldAssets` floor (live 10,000 reUSD). If bad debt exceeds the pool it is socialized to reUSD holders — which is exactly what the June-2025 exploit forced.
- **June-2025 exploit:** a freshly deployed, near-empty market was drained for ~$9.5M via an ERC-4626 donation attack — the attacker inflated the empty collateral vault's share price so `1e36/price` FLOORED TO ZERO, making every position look infinitely solvent, then borrowed ~$10M reUSD against ~1 wei of collateral. The loss was socialized: $6.0M from the Insurance Pool, ~$2.86M in donations, and a $1.13M Yearn loan, fully repaid by Aug 2025. Prior audits had the vulnerable code in scope and none flagged it — which is why per-pair collateral-oracle sanity bounds are the first thing to verify on any newly added market.
- **The sreUSD vault:** an ERC-4626 auto-compounding wrapper over reUSD (also a LayerZero OFT) with NO supply capability anywhere — no privileged share-mint, no reUSD mint/burn access. Its reward rate is Core-capped (`setMaxDistributionPerSecondPerAsset`, live ~20% APR) and its linear 7-day reward stream is specifically designed to resist the ERC-4626 donation-manipulation class.
- **Cross-chain surface:** reUSD (and sreUSD) inherit LayerZero's `OFT` and are wired to the live LZ v2 mainnet endpoint, but have ZERO peers configured on every tested chain — the bridge is scaffolded and NOT exercisable today. Core (the token owner) can activate a peer plus DVN config unilaterally in one tx with no additional governance step, so treat a first `setPeer` event as a supply-surface change to review.
- **RSUP stack:** the GovToken (RSUP), `EmissionsController`, `GovStaker` and GovStakerEscrow contracts mint and stake RSUP, NOT reUSD. The scanner's 'supply authority chain' and 'no-timelock' findings on GovToken, EmissionsController and GovStaker that appear to link them to reUSD are transitive getter-pointer over-scan edges that terminate at reUSD's `operators` mapping WITHOUT conferring mint rights (GovStakerEscrow carries no such finding). Keep this stack out of the reUSD supply story except to note it is not a reUSD mint lever.
- **Audit history:** pre-launch audits by yAudit/Electisec (Jan 2025) and ChainSecurity (Mar 2025); post-exploit re-audits (ChainSecurity v2, Electisec Inflation-Fixes) committed 2025-08-20; sreUSD-specific audits from both firms committed 2025-10-16. No audit found from Trail of Bits, Code4rena, Sherlock, or Cantina — and no pre-launch audit flagged the June-2025 donation vector.

**Referenced material**

- **[DOCS]** [CDP model overview](https://docs.resupply.finance/resupply-protocol/overview)
- **[DOCS]** [Redemption/peg mechanics](https://docs.resupply.finance/resupply-protocol/stability-mechanics)
- **[DOCS]** [sreUSD dynamic off-peg interest-rate mechanism (50-60% of ris…](https://docs.resupply.finance/resupply-protocol/savings-reusd)
- **[DOCS]** [Bad-debt backstop mechanics; 7-day unstake cooldown; 'protoco…](https://docs.resupply.finance/resupply-protocol/insurance-pool)
- **[DOCS]** [RSUP supply/emissions (no max supply, 60% at TGE, Y1-Y5 12/10…](https://docs.resupply.finance/resupply-governance/tokenomics)
- **[DOCS]** [Monorepo](https://github.com/resupplyfi/resupply)
- **[GOVERNANCE]** [Discourse governance forum (gov.resupply.fi redirects here)](https://gov.resupply.finance)
- **[GOVERNANCE]** [Voter contract](https://etherscan.io/address/0x11111111063874ce8dc6232cb5c1c849359476e6)
- **[AUDIT]** [All 8 audit reports: yAudit/Electisec + ChainSecurity (pre-la…](https://github.com/resupplyfi/resupply/tree/main/audits)
- **[AUDIT]** [Electisec/yAudit public report page](https://reports.electisec.tech/reports/12-2024-ResupplyFinance)

</details>

<details>
<summary><strong>📖 Terms</strong> <em>— recurring protocol jargon</em></summary>

- **Core / CoreOwnable** — The Prisma-style authority hub (0xc07e…). Every Resupply contract resolves owner() / onlyOwner to it, and Core.execute(target, data) is the universal privileged-action dispatcher with zero delay of its own.
- **Voter** — The DAO governance contract (0x11111111…) that holds unrestricted Core.execute — the supreme authority, reached only through the 8-day vote + executionDelay proposal path.
- **operatorPermissions** — Core's per-(caller, target, selector) grant map. A set grant lets a non-Voter caller invoke one specific function via Core.execute instantly, bypassing the Voter's 8-day path.
- **wildcard grant (target = 0x0)** — An operatorPermissions grant whose target is the zero address — valid against ANY contract for that selector, broader than a single-target grant.
- **AuthHook** — An optional Core hook that can attach a delay or conditions to an operator grant. None is set on this deployment, so the operator grants are instant.
- **UUPS** — An upgrade pattern where the upgrade entrypoint (upgradeToAndCall) lives in the implementation contract itself, so replacing the impl can also remove its own guards.
- **OFT (Omnichain Fungible Token)** — LayerZero's cross-chain token standard. reUSD is an OFT, so a configured peer on another chain is a cross-chain mint source. It currently has 0 peers (dormant).
- **guardedRegistryKeys** — A set of Registry keys the Guardian's normal setRegistryAddress route refuses to repoint. The check lives inside the Guardian implementation, so a Guardian upgrade can drop it.
- **regPair gate / registeredPairs** — The Registry check that only registered CDP pairs may mint reUSD — distinct from the generic setAddress key map.

</details>

<a id="sec-off-chain-deps"></a>
<details>
<summary><strong>🌐 Off-Chain Dependencies</strong> — risk that extends beyond the chain</summary>

> *1 control surface extends beyond on-chain observability. Each entry shows what the analyst CAN observe (on-chain signal) alongside the off-chain dependency it relies on.*

- **1. governance** 🟠 — reUSD is otherwise a fully on-chain-collateralized CDP: custody, oracle, backing, redemption, and compliance are all on-chain (verified cycle-3). Its ONE off-chain dependency is the key custody and independence of the 5 signers behind the 3-of-5 ops Safe. That custody is load-bearing because the same Safe holds instant, un-timelocked on-chain authority — Core.setVoter, the UpgradeOperator manager role (2 of 3 UUPS proxies), and the sole approved-deployer slot — with no on-chain recovery; those levers are themselves graded on-chain in critical_parameters #1/#2. The off-chain unknown — and the reason this belongs here rather than only in the on-chain lever list — is whether the 5 keys are independently and competently held, which cannot be observed on-chain (team_questions Q-01).
    - *On-chain signal:* Core.setVoter grant: operatorPermissions[0xfe11a5009f...][Core][0x4bc2a657]==true, no AuthHook, set block 23225032. UpgradeOperator.manager()==0xfe11a5009f... ResupplyPairDeployer.approvedDeployers[0xfe11a5009f...]==true. Monitor Core OperatorSet events targeting selector 0x4bc2a657, and VoterSet events on Core.
    - *Off-chain dependency:* The 5 signers behind Safe 0xfe11a5009f2121622271e7dd0fd470264e076af6 (3-of-5 threshold). One resolves to ENS c2tp.eth (0xAAc0aa431c237C2C0B5f041c8e59B3f1a43aC78F, plausibly Convex-affiliated — same identity credited in the June-2025 exploit recovery). The other 4 (0x4D1b5627..., 0xBd0a74e5..., 0x1101c94c..., 0x1B1D2806...) carry no public label found this cycle — independence/custody practices not confirmed (team_questions Q-01).
    - *Recovery path:* No on-chain recovery once the Safe exercises setVoter — it is instant and un-timelocked by design. The only mitigants are the 3-of-5 quorum requirement and (for reUSD mint specifically) the fact that reUSD.setOperator is itself also Core-gated, so the Safe would need a second Core.execute call after seizing voter. No emergency pause exists on this specific vector.

</details>

<a id="sec-market-ceilings"></a>
<details>
<summary><strong>📊 Registered CDP Markets</strong> <span class="section-sub">per-market supply caps</span></summary>

> *22 registered market(s), 13 active. Aggregate borrowlimit (reusd) = **670.0M** (max mint capacity); aggregate borrowed = **28.5M** (**4%** utilized) — live total reUSD exposure. Enumerated live each scan, so a newly-registered market appears automatically. Ceiling changes are flagged in Changes-Since.*

> 🟢 **Withdrawable backing liquidity: 50.0M** idle in the underlying CurveLend/Fraxlend venues across 13 active market(s) — **175.2%** of outstanding borrows could be realised as hard stables right now. Highest single-venue utilization **86.6%**. Floor 25%.

> *Idle = venue `totalAssets() − total_debt()` (CurveLend) or `totalAsset() − totalBorrow()` (Fraxlend), read live per active market. This is venue-level capacity shared with all other borrowers of that venue, so it is an upper bound on what a reUSD redeemer could withdraw. Display-only: it moves every block and is deliberately excluded from Changes-Since.*

| # | Market | Name | Age | borrowLimit (reUSD) | Borrowed | Utilization | Backing Liq | Venue Util |
|---:|---|---|---:|---:|---:|---:|---:|---:|
| 0 | [`0xC518...34A1`](https://etherscan.io/address/0xC5184cccf85b81EDdc661330acB3E41bd89F34A1) | Resupply Pair (CurveLend: crvUSD/sfrxUSD) - 1 | 1.8y | 0 | 5.0M | 497302509399732924006268928.0% | 2.0M | 64.3% |
| 1 | [`0x0806...9fdF`](https://etherscan.io/address/0x08064A8eEecf71203449228f3eaC65E462009fdF) | Resupply Pair (CurveLend: crvUSD/sDOLA) - 1 *(inactive)* | 1.8y | 0 | 147 | — | — | — |
| 2 | [`0x39Ea...505C`](https://etherscan.io/address/0x39Ea8e7f44E9303A7441b1E1a4F5731F1028505C) | Resupply Pair (CurveLend: crvUSD/sUSDe) - 1 | 1.8y | 45.0M | 1.8M | 3.9% | 364,406 | 83.4% |
| 3 | [`0x3b03...5706`](https://etherscan.io/address/0x3b037329Ff77B5863e6a3c844AD2a7506ABe5706) | Resupply Pair (CurveLend: crvUSD/USDe) - 1 *(inactive)* | 1.8y | 0 | 418 | — | — | — |
| 4 | [`0x22B1...3c7e`](https://etherscan.io/address/0x22B12110f1479d5D6Fd53D0dA35482371fEB3c7e) | Resupply Pair (CurveLend: crvUSD/tBTC) - 1 *(inactive)* | 1.8y | 0 | 0 | — | — | — |
| 5 | [`0x2d8e...bc9D`](https://etherscan.io/address/0x2d8ecd48b58e53972dBC54d8d0414002B41Abc9D) | Resupply Pair (CurveLend: crvUSD/WBTC) - 1 | 1.8y | 100.0M | 3.0M | 3.0% | 601,593 | 82.1% |
| 6 | [`0xCF1d...520D`](https://etherscan.io/address/0xCF1deb0570c2f7dEe8C07A7e5FA2bd4b2B96520D) | Resupply Pair (CurveLend: crvUSD/WETH) - 1 | 1.8y | 100.0M | 207,762 | 0.2% | 115,627 | 70.9% |
| 7 | [`0x4A7c...5E33`](https://etherscan.io/address/0x4A7c64932d1ef0b4a2d430ea10184e3B87095E33) | Resupply Pair (CurveLend: crvUSD/wstETH) - 1 | 1.8y | 100.0M | 1.3M | 1.3% | 270,136 | 80.5% |
| 8 | [`0x3F2b...A5f7`](https://etherscan.io/address/0x3F2b20b8E8Ce30bb52239d3dFADf826eCFE6A5f7) | Resupply Pair (Fraxlend: frxUSD/sfrxETH) - 1 | 1.8y | 50.0M | 200,994 | 0.4% | 1.2M | 73.8% |
| 9 | [`0x2125...1EA0`](https://etherscan.io/address/0x212589B06EBBA4d89d9deFcc8DDc58D80E141EA0) | Resupply Pair (Fraxlend: frxUSD/sUSDe) - 1 | 1.8y | 15.0M | 55,311 | 0.4% | 172,251 | 0.2% |
| 10 | [`0x55c4...4aDb`](https://etherscan.io/address/0x55c49c707aA0Ad254F34a389a8dFd0d103894aDb) | Resupply Pair (Fraxlend: frxUSD/WBTC) - 1 *(inactive)* | 1.8y | 0 | 0 | — | — | — |
| 11 | [`0x24CC...c864`](https://etherscan.io/address/0x24CCBd9130ec24945916095eC54e9acC7382c864) | Resupply Pair (Fraxlend: frxUSD/scrvUSD) - 1 | 1.8y | 50.0M | 47,249 | 0.1% | 52,609 | 1.6% |
| 12 | [`0xb557...e6c1`](https://etherscan.io/address/0xb5575Fe3d3b7877415A166001F67C2Df94D4e6c1) | Resupply Pair (Fraxlend: frxUSD/WBTC) - 2 | 1.8y | 100.0M | 76,005 | 0.1% | 111,962 | 29.9% |
| 13 | [`0x27AB...8797`](https://etherscan.io/address/0x27AB448a75d548ECfF73f8b4F36fCc9496768797) | Resupply Pair (CurveLend: crvUSD/sDOLA) - 2 *(inactive)* | 1.7y | 0 | 271,030 | — | — | — |
| 14 | [`0x57E6...3f06`](https://etherscan.io/address/0x57E69699381a651Fb0BBDBB31888F5D655Bf3f06) | Resupply Pair (CurveLend: crvUSD/sUSDS) - 1 *(inactive)* | 1.6y | 0 | 0 | — | — | — |
| 15 | [`0xF4A6...83EF`](https://etherscan.io/address/0xF4A6113FbD71Ac1825751A6fe844A156f60C83EF) | Resupply Pair (CurveLend: crvUSD/tBTC) - 2 *(inactive)* | 1.6y | 0 | 5 | — | — | — |
| 16 | [`0x6e90...6bd6`](https://etherscan.io/address/0x6e90c85a495d54c6d7E1f3400FEF1f6e59f86bd6) | Resupply Pair (CurveLend: crvUSD/wstUSR) - 1 *(inactive)* | 1.5y | 0 | 0 | — | — | — |
| 17 | [`0xD425...A82c`](https://etherscan.io/address/0xD42535Cda82a4569BA7209857446222ABd14A82c) | Resupply Pair (CurveLend: crvUSD/fxSAVE) - 1 *(inactive)* | 1.3y | 0 | 91,728 | — | — | — |
| 18 | [`0x2fdD...9413`](https://etherscan.io/address/0x2fdD3c0a682e5774205F0F6D3eD3c9D1b9Cb9413) | Resupply Pair (CurveLend: crvUSD/sreUSD) - 1 | 11mo | 30.0M | 132,102 | 0.4% | 41.9M | 30.4% |
| 19 | [`0xEcce...C25A`](https://etherscan.io/address/0xEcceF525b3063705DA5075a1ce5De1892D24C25A) | Resupply Pair (CurveLendV2: crvUSD/sDOLA) - 1 | 4mo | 20.0M | 9.6M | 48.1% | 2.2M | 78.5% |
| 20 | [`0x0837...Cb56`](https://etherscan.io/address/0x0837E20D15585B4cA5c1a3fCedCCF8f72855Cb56) | Resupply Pair (CurveLendV2: crvUSD/sfrxUSD) - 1 | 4mo | 40.0M | 6.5M | 16.3% | 946,567 | 86.6% |
| 21 | [`0x09f2...74a3`](https://etherscan.io/address/0x09f2030BB41841ECa3cBC32a4c6478C844E274a3) | Resupply Pair (CurveLendV2: crvUSD/syrupUSDC) - 1 | 4mo | 20.0M | 266,420 | 1.3% | 56,184 | 85.7% |

</details>

<a id="sec-oracle-surface"></a>
<details>
<summary><strong>🔮 reUSD Oracle Surface</strong> <span class="section-sub">price-source wiring + who can change it</span></summary>

> *Live-read each scan; a repointed feed or retuned delay is flagged in Changes-Since. All repoint levers are Core-only (8-day Voter path); decoder-verified NONE has a fast Core operator grant across all 24 grants (2026-07-22). ⚡ The ops Safe's setVoter grant collapses that 8-day buffer to instant (critical_parameters #1). The functions that change these pointers (setRegistryAddress / setGuardedRegistryKey / setMaxOracleDelay) are listed as levers under Critical Parameters — this section is the live current state, that section is the mutation surface.*

| Piece | Resolves to | Age | Authority | Delay | Note |
|---|---|---|---|---|---|
| reUSD peg oracle (REUSD_ORACLE) | [`0x3A1E...28e4`](https://etherscan.io/address/0x3A1E320f289eeF2636B6D7Aa5C0f9202ee9928e4) | 10mo | Core setRegistryAddress (8-day Voter); guardedRegistryKey | 8-day (guarded) | Live feed selecting reUSD's price — currently the immutable ReusdOracle 0x3a1e320f (Curve reUSD/scrvUSD EMA). Repointing = changing reUSD's price source. |
| PriceWatcher (PRICE_WATCHER) | [`0xAaaa...9251`](https://etherscan.io/address/0xAaaa0013e2ec451F76816d1e0a02ABA596dd9251) | 1.3y | Core setRegistryAddress (8-day Voter) | 8-day | Interest-rate discount watcher (NOT the peg price). Its own oracle() pointer is stale vs REUSD_ORACLE (Q-07). |

</details>

<a id="sec-critical-params"></a>
<details>
<summary><strong>🎚️ Critical Parameter Levers</strong> — the one-tx risk levers to watch</summary>

> *11 on-chain parameter levers that are curated as high-impact for lender-side risk (direct dilution / safety-mechanism closure / authority transfer / oracle repointing). Each entry shows current value, the threshold that triggers the impact, and the role-holder controlling the lever.*

- **1. `setVoter(address newVoter)`** 🔴 on [**Core (0xc07e000044F95655c11fda4cD37F70A94d7e0a7d)**](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d)
    - *Role gate:* onlyCore, reachable via Core.execute by the current voter OR by the ops Safe 0xfe11a5009f... which holds a LIVE, delay-less, hookless operator grant (set block 23225032).
    - *Threshold:* One multisig tx (3-of-5 signatures), zero delay, zero governance vote.
    - *Impact:* Reassigns the supreme arbitrary-execute authority. Once voter is seized, the new voter can call Core.execute against ANY target — including reUSD.setOperator (add a new minter) or direct reUSD.mint (Core is reUSD's owner). This bypasses the Voter contract's 8-day proposal/quorum/timelock machinery entirely — the "real" governance timelock is not the actual bottleneck; this operator grant is. Single most dangerous finding in this profile. Multisig-quorum-tempered (3-of-5), not a single-key path, but genuinely instant and un-timelocked.
- **2. `upgradeToAndCall(address target, address newImplementation, bytes data)`** 🔴 on [**UpgradeOperator (0x82ba27ee62fc490f81fefce5ac9c2f238f8b5543)**](#c-0x82ba27ee62fc490f81fefce5ac9c2f238f8b5543)
    - *Role gate:* onlyOwnerOrManager — manager == ops Safe 0xfe11a5009f... (or Core/voter, slow path).
    - *Threshold:* Scoped to exactly two UUPS proxies: GuardianUpgradeable (0xa4745e0b) and RedemptionOperator (0x3f7c15d0). No AuthHook; Core.execute carries no delay.
    - *Impact:* Instant (zero-delay, zero-review-window) logic replacement on two proxies that together control the global pause switch, the redemption guard, registry-pointer repoints, and the exclusive above-peg redemption caller. A malicious/buggy upgrade weaponizes whatever those proxies already hold. ⚠️ CYCLE-3 CATCH: a hostile GuardianUpgradeable impl DROPS the guardedRegistryKeys check (that check lives INSIDE the Guardian impl, so the upgrade removes it) and then uses the Guardian's live setAddress grant on the Registry to repoint REUSD_ORACLE and VOTER — neither is in the Registry's own getProtectedKeys(), so setAddress does NOT revert. THIS is an instant, single-actor (3/5 ops Safe), un-timelocked path to hijack reUSD's price oracle — the June-2025 exploit class — verified on-chain @ block 25626347. The 9 Registry handler keys stay protected even against a malicious upgrade. Bounded to exactly these two targets (no global grant, TreasuryManager excluded); 3-of-5 quorum-tempered. Finding split (decisions[]): GuardianUpgradeable upgrade = CRITICAL (broad + instant oracle reach); RedemptionOperator upgrade = HIGH (bounded, anti-dilutive, on-chain recovery).
- **3. `setOracle(address _newOracle)`** 🟠 on [**ResupplyPair (per-market; e.g. 0xc5184cccf85b81eddc661330acb3e41bd89f34a1)**](#c-0xc5184cccf85b81eddc661330acb3e41bd89f34a1)
    - *Role gate:* onlyOwner (Core). No fast-operator grant found for this selector — Voter's 8-day path is the only route identified.
    - *Threshold:* Live default oracle (BasicVaultOracle) has only an UPPER bound check (<1e22) — no lower bound, no TWAP, no external sanity.
    - *Impact:* Repoints the collateral price source that drives solvency (_isSolvent), liquidation payout, and redemption collateral release. This is the EXACT mechanism class exploited in June 2025 (an ERC-4626 share-price / exchange-rate manipulation). A hostile or buggy oracle can mask insolvent positions (blocking liquidation -> bad debt) or over-release collateral. 8-day DAO-timelock-bound (no instant path found), which is the material difference from the June-2025 incident (that exploited a pre-existing bad oracle DESIGN, not a governance repoint).
- **4. `addPair(address _pairAddress)`** 🟠 on [**ResupplyRegistry (0x10101010e0c3171d894b71b3400668af311e7d94)**](#c-0x10101010e0c3171d894b71b3400668af311e7d94)
    - *Role gate:* onlyOwner (Core). Voter's 8-day path only — PairAdder's intended fast-operator helper is on-chain non-functional (0 executions).
    - *Threshold:* N/A — binary registration; each newly registered pair inherits full mint rights bounded only by its own borrowLimit.
    - *Impact:* The confer-mint lever: registering a pair grants it the ability to pass Registry.mint()'s regPair gate and inflate reUSD supply. The ultimate dilution-ENABLING lever in the protocol, but 8-day DAO-timelock-bound.
- **5. `setPairBorrowLimitRamp(address _pair, uint256 _newBorrowLimit, uint256 _endTime) / updatePairBorrowLimit(address _pair)`** 🟠 on [**BorrowLimitController (0x0950000465476f4470e74aed93e7dd414012bb7d)**](#c-0x0950000465476f4470e74aed93e7dd414012bb7d)
    - *Role gate:* Ramp target: onlyOwner (Core, 8-day path). Ramp advance: PERMISSIONLESS, but arithmetically bounded within [prevLimit, Core-approved target].
    - *Threshold:* Up-only, >=7-day linear ramp; target capped at uint128.max (not a real ceiling).
    - *Impact:* The per-market reUSD debt-ceiling lever — directly caps how much a market can mint. Cannot be lowered via this path (only via pair.setBorrowLimit directly, also Core-gated) and cannot ramp faster than 7 days once armed. Governance-set target with a permissionless, safely-bounded advance mechanism.
- **6. `setCreationCode(bytes _creationCode)`** 🟠 on [**ResupplyPairDeployer (0x5555555558b7309ecb0fbb23e609ec3c6f74c2ea)**](#c-0x5555555558b7309ecb0fbb23e609ec3c6f74c2ea)
    - *Role gate:* onlyOwner (Core, 8-day path).
    - *Threshold:* No validation beyond deployment success — arbitrary bytecode.
    - *Impact:* Sets the create2 template used for EVERY FUTURE ResupplyPair. Does not affect the 19 already-deployed markets. A malicious/buggy template becomes a market that, once separately registered, could mint reUSD outside normal borrow-limit/oracle invariants. Highest-leverage single function in the deployer trio; 8-day-bound.
- **7. `setRegistryAddress(string _key, address _address)`** 🟠 on [**GuardianUpgradeable (proxy 0xa4745e0b1f40ab3dcfd98f381835de591a8974e3)**](#c-0xa4745e0b1f40ab3dcfd98f381835de591a8974e3)
    - *Role gate:* onlyGuardian == ops Safe 0xfe11a5009f... (instant, zero delay).
    - *Threshold:* DOUBLE-guarded: the Registry's own getProtectedKeys() hard-reverts setAddress on the 9 handler keys (LIQUIDATION/REDEMPTION/INSURANCE/TREASURY/FEE_DEPOSIT/REWARD/STAKER/L2/VEST); the Guardian additionally guardedRegistryKeys-blocks REUSD_ORACLE + VOTER on this normal path.
    - *Impact:* Instant repoint of AUXILIARY registry keys only. The 9 handler pointers (redemption/liquidation/insurance/treasury/fee/reward/staker/l2/vest) are Registry-protected — setAddress hard-reverts on them (getProtectedKeys) — so this lever cannot repoint them. REUSD_ORACLE + VOTER are Guardian-guardedRegistryKeys- blocked on THIS normal path. Cannot register a rogue minting pair (generic setAddress map, distinct from registeredPairs/addPair). A bounded config lever if the 3/5 Safe is compromised. The guardedRegistryKeys block on REUSD_ORACLE/VOTER is bypassable via the Guardian UPGRADE path (critical_parameters #2) — see decisions[] "Guardian-upgrade instant oracle repoint".
- **8. `updateGuardSettings(bool _guardEnabled, uint256 _permissionlessPriceThreshold) / setBaseRedemptionFee(uint256 _fee)`** 🟠 on [**RedemptionHandler (0x5eeb063d0abefbbc78f576e28d762a16b637a025)**](#c-0x5eeb063d0abefbbc78f576e28d762a16b637a025)
    - *Role gate:* setBaseRedemptionFee: onlyOwner (Core), 8-day Voter path. ⚠️ updateGuardSettings: ALSO reachable INSTANTLY — the Guardian holds a live wildcard operatorPermissions grant for updateGuardSettings (0xaec35fdb), invoked via Guardian.updateRedemptionGuardSettings (onlyGuardian == ops Safe) → core.execute. The 3/5 ops Safe can instantly disable below-peg permissionless redemption (3/5-mediated + reversible → HIGH).
    - *Live current value (as of block 24,506,520):* `True`
    - *Recorded changes:* 1 historical event(s); last setter `0xfC4B2a62A06cb2E1C6A743E9aE327Bb16977E4c1`
    - *Threshold:* setBaseRedemptionFee capped at 100% (require _fee<=1e18); updateGuardSettings has no bound (guardEnabled + threshold=0 blocks ALL permissionless redemption).
    - *Impact:* reUSD's peg-arbitrage floor is governance-adjustable: Core can switch off the below-peg permissionless redemption backstop entirely, or raise the redemption fee toward 100% (making it economically worthless). Neither is a supply-dilution lever, but both weaken the mechanism that disciplines reUSD's secondary-market price under stress — material for a FiRM lender pricing reUSD collateral. setBaseRedemptionFee is 8-day-bound; the guard-disable (updateGuardSettings) is INSTANT via the ops-Safe Guardian grant.
- **9. `setRegistryAddress("REUSD_ORACLE", newOracle) — reUSD price-source repoint`** 🟠 on **ResupplyRegistry (0x10101010...) via Core**
    - *Role gate:* onlyOwner (Core) → 8-day Voter path for the NORMAL Guardian setRegistryAddress route (guardedRegistryKeys blocks it). ⚠️ The ops Safe ALSO has an INSTANT path via the Guardian UPGRADE (critical_parameters #2): a malicious Guardian impl drops the guardedRegistryKeys check and repoints REUSD_ORACLE via the Guardian's live setAddress grant (REUSD_ORACLE is NOT in the Registry's protectedKeys). REUSD_ORACLE is Voter-buffered ONLY against the slow path. See decisions[] 'Guardian-upgrade instant oracle repoint'.
    - *Threshold:* Changes which oracle sets reUSD's price. Today the immutable ReusdOracle (Curve EMA); a repoint to a hostile/thin feed mis-prices reUSD everywhere it is used as collateral.
    - *Impact:* THE reUSD price-source lever. 8-day-Voter-bound + guarded → HIGH against the SLOW path only. ⚡ TWO instant collapse paths (both the 3/5 ops Safe): (1) setVoter grant (CRITICAL #1) — seize voter → un-guard → repoint; (2) Guardian upgrade (CRITICAL #2) — strip the guard, repoint via the Guardian's setAddress grant (REUSD_ORACLE not Registry-protected). Live value tracked in the Oracle Surface section.
- **10. `setGuardedRegistryKey(key, bool) — un-guard the REUSD_ORACLE / VOTER protection`** 🟠 on **GuardianUpgradeable (0xa4745e0b) — the guardedRegistryKeys mapping + setGuardedRegistryKey live here (onlyOwner==Core), NOT on the Registry (cycle-3 attribution fix)**
    - *Role gate:* onlyOwner (Core) → 8-day Voter path. No fast-operator grant (decoder-verified across 24 grants).
    - *Threshold:* The meta-lever behind the oracle guard. Un-guarding REUSD_ORACLE removes the block that stops the Guardian ops-Safe from repointing reUSD's price source instantly.
    - *Impact:* Governs whether the REUSD_ORACLE guard even holds — the durability dependency the setRegistryAddress entry above flags. Un-guard → the Guardian (ops Safe) regains an INSTANT setRegistryAddress path to reUSD's oracle. 8-day-bound to invoke → HIGH; ⚡ setVoter collapses it. The REUSD_ORACLE pointer this guards is live-tracked in the Oracle Surface section.
- **11. `setMaxOracleDelay(uint256) — oracle staleness threshold`** 🟠 on **ResupplyPair (per-market) via Core — setMaxOracleDelay is a per-pair ResupplyPair fn, NOT a Registry fn (cycle-3 attribution fix)**
    - *Role gate:* onlyOwner (Core, per-pair ResupplyPair) → 8-day Voter path. (Not a Registry function — the Registry only carries the IResupplyPair interface for typed calls; tracked as a lever, not a live Oracle-Surface read.)
    - *Threshold:* How stale an oracle reading may be before rejection. Too high = accepts stale/manipulable prices; too low = liveness/DoS on valid readings.
    - *Impact:* The freshness guard on reUSD's price feeds — the freshness half of the June-2025-class defense. Mis-set toward stale-tolerant weakens manipulation resistance. 8-day-bound → HIGH; ⚡ setVoter collapses. The feeds this threshold guards are the ones listed live in the Oracle Surface section.

</details>

## 📑 Table of Contents

1. [Analyst Focus Areas](#analyst-focus-areas)
2. Contracts
   - [reUSD ★](#c-0x57ab1e0003f623289cd798b1824be09a793e4bec)
   - [EndpointV2](#c-0x1a44076050125825900e736c501f859c50fe728c)
   - [Core](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d)
   - [ResupplyRegistry](#c-0x10101010e0c3171d894b71b3400668af311e7d94)
   - [Voter](#c-0x11111111063874ce8dc6232cb5c1c849359476e6)
   - [VeCrvOperator](#c-0x03e1538d33778c3711a075af99fc75fcb31ed341)
   - [PairAdder](#c-0x09500002956877b910acec25c4b4dd57950e1d27)
   - [BorrowLimitController](#c-0x0950000465476f4470e74aed93e7dd414012bb7d)
   - [TreasuryManagerUpgradeable](#c-0x4cf97a55d58aad14c493a46c8151a0bfffb10403)
   - [UpgradeOperator](#c-0x82ba27ee62fc490f81fefce5ac9c2f238f8b5543)
   - [GuardianUpgradeable](#c-0xa4745e0b1f40ab3dcfd98f381835de591a8974e3)
   - [ResupplyPairDeployer](#c-0x5555555558b7309ecb0fbb23e609ec3c6f74c2ea)
   - [ERC1967Proxy](#c-0x3f7c15d053ab332d194d0040815e466d34387e40)
   - [RedemptionHandler](#c-0x5eeb063d0abefbbc78f576e28d762a16b637a025)
   - [LiquidationHandler](#c-0x88888888c227c36401493ed9f3e3dcc3800b2634)
   - [InsurancePool](#c-0x00000000efe883b3304aff71eacf72dbc3e1b577)
   - [ReusdOracle](#c-0x3a1e320f289eef2636b6d7aa5c0f9202ee9928e4)
   - [PriceWatcher](#c-0xaaaa0013e2ec451f76816d1e0a02aba596dd9251)
   - [GovStaker](#c-0x22222222e9fe38f6f1fc8c61b25228adb4d8b953)
   - [GovToken](#c-0x419905009e4656fdc02418c7df35b1e61ed5f726)
   - [GovStakerEscrow](#c-0x9b44e63fc1a252861bf6d4150b58f2de84b5c135)
   - [EmissionsController](#c-0x33333333df05b0d52edd13d230461e5a0f5a4706)
3. [⚡ Authority Concentration](#-authority-concentration)
4. [⛔ Sanctions Screening](#-sanctions-screening)
5. [EOA Exposure Summary](#eoa-exposure-summary)
6. [✅ Scan Integrity](#scan-integrity)

## Analyst Focus Areas &nbsp;&nbsp;☑ Profile reviewed

> **Observational findings — not risk determinations.** Each item below is a focus point for the Risk Analyst to interpret against collateralization context and the protocol's stated intent. Attention levels (CRITICAL / HIGH / LOW) reflect the scanner's heuristic weight — not a realized risk to FiRM. These observations support future risk assessments; they do not constitute one.

> **4 critical-attention** and **47 high-attention** observation(s) across 23 contract(s).

<details>
<summary><strong>View findings (collapsed — profile reviewed)</strong></summary>


### 🔴 CRITICAL (4)

- 🔴 [**Observed: upgrade path has no timelock on GuardianUpgradeable**](#c-0xa4745e0b1f40ab3dcfd98f381835de591a8974e3) — Proxy can be upgraded without a timelock delay — no observation window for users. Verify governance design.
- 🔴 [**Observed: unknown upgrade controller on ERC1967Proxy**](#c-0x3f7c15d053ab332d194d0040815e466d34387e40) — `upgradeability (UUPS)` has no resolved controller — verify upgradeability origin.
- 🔴 [**Observed: upgrade path has no timelock on ERC1967Proxy**](#c-0x3f7c15d053ab332d194d0040815e466d34387e40) — Proxy can be upgraded without a timelock delay — no observation window for users. Verify governance design.
- 🎚️ [**Observed: 11 critical parameter levers (CRITICAL: 2, HIGH: 9)**](#sec-critical-params) — Asset has 11 on-chain parameter levers curated as high-impact for lender-side risk. See the 🎚️ Critical Parameter Levers section for the role gate, current value, threshold, and impact of each. These are singular setters / function calls that flip risk surface in one tx — direct dilution, safety-mechanism closure, authority transfer, or oracle repointing. Verify role-gate identities and threshold distance-to-trigger against current operating posture.

### 🟠 HIGH (49)

- 🟠 **Observed: Core controls both admin and upgrades** — `0xc07e000044F95655c11fda4cD37F70A94d7e0a7d` holds admin + upgrade authority across BorrowLimitController, EmissionsController, GovStaker, GovToken, GuardianUpgradeable, InsurancePool, LiquidationHandler, PairAdder, PriceWatcher, RedemptionHandler, ResupplyPairDeployer, ResupplyRegistry, Stablecoin, TreasuryManagerUpgradeable, UpgradeOperator, VeCrvOperator, Voter — single entity controls full stack. Verify governance design.

<details>
<summary>💰 **Observed: 19 role(s) with supply-altering capability** — Supply-altering surface — assess each holder's custody and governance. Expand for all roles (each links to its contract card).</summary>

- 💰 [**`borrowLimitController (Core operator grant)` on Core**](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) — 0xc07e...0a7d — held by 0x0950...BB7D — open the role card for holder identities & admin chain.
- 💰 [**`pairDeployer (Core operator grant)` on Core**](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) — 0xc07e...0a7d — held by 0x5555...C2Ea — open the role card for holder identities & admin chain.
- 💰 [**`owner()` on EmissionsController**](#c-0x33333333df05b0d52edd13d230461e5a0f5a4706) — 0x3333...4706 — held by 0xc07e...0a7d — open the role card for holder identities & admin chain.
- 💰 [**`escrow()` on GovStaker**](#c-0x22222222e9fe38f6f1fc8c61b25228adb4d8b953) — 0x2222...B953 — held by 0x9B44...c135 — open the role card for holder identities & admin chain.
- 💰 [**`endpoint()` on GovToken**](#c-0x419905009e4656fdc02418c7df35b1e61ed5f726) — 0x4199...F726 — held by 0x1a44...728c — open the role card for holder identities & admin chain.
- 💰 [**`minter()` on GovToken**](#c-0x419905009e4656fdc02418c7df35b1e61ed5f726) — 0x4199...F726 — held by 0x3333...4706 — open the role card for holder identities & admin chain.
- 💰 [**`owner()` on GovToken**](#c-0x419905009e4656fdc02418c7df35b1e61ed5f726) — 0x4199...F726 — held by 0xc07e...0a7d — open the role card for holder identities & admin chain.
- 💰 [**`owner()` on LiquidationHandler**](#c-0x88888888c227c36401493ed9f3e3dcc3800b2634) — 0x8888...2634 — held by 0xc07e...0a7d — open the role card for holder identities & admin chain.
- 💰 [**`owner()` on PairAdder**](#c-0x09500002956877b910acec25c4b4dd57950e1d27) — 0x0950...1D27 — held by 0xc07e...0a7d — open the role card for holder identities & admin chain.
- 💰 [**`owner()` on PriceWatcher**](#c-0xaaaa0013e2ec451f76816d1e0a02aba596dd9251) — 0xAaaa...9251 — held by 0xc07e...0a7d — open the role card for holder identities & admin chain.
- 💰 [**`redemptionOperator()` on RedemptionHandler**](#c-0x5eeb063d0abefbbc78f576e28d762a16b637a025) — 0x5eeB...A025 — held by 0x3F7C...7E40 — open the role card for holder identities & admin chain.
- 💰 [**`registry()` on RedemptionHandler**](#c-0x5eeb063d0abefbbc78f576e28d762a16b637a025) — 0x5eeB...A025 — held by 0x1010...7D94 — open the role card for holder identities & admin chain.
- 💰 [**`owner()` on ResupplyPairDeployer**](#c-0x5555555558b7309ecb0fbb23e609ec3c6f74c2ea) — 0x5555...C2Ea — held by 0xc07e...0a7d — open the role card for holder identities & admin chain.
- 💰 [**`insurancePool` on ResupplyRegistry**](#c-0x10101010e0c3171d894b71b3400668af311e7d94) — 0x1010...7D94 — held by 0x0000...b577 — open the role card for holder identities & admin chain.
- 💰 [**`liquidationHandler` on ResupplyRegistry**](#c-0x10101010e0c3171d894b71b3400668af311e7d94) — 0x1010...7D94 — held by 0x8888...2634 — open the role card for holder identities & admin chain.
- 💰 [**`owner()` on ResupplyRegistry**](#c-0x10101010e0c3171d894b71b3400668af311e7d94) — 0x1010...7D94 — held by 0xc07e...0a7d — open the role card for holder identities & admin chain.
- 💰 [**`endpoint()` on Stablecoin**](#c-0x57ab1e0003f623289cd798b1824be09a793e4bec) — 0x57aB...4Bec — held by 0x1a44...728c — open the role card for holder identities & admin chain.
- 💰 [**`operators` on Stablecoin**](#c-0x57ab1e0003f623289cd798b1824be09a793e4bec) — 0x57aB...4Bec — held by 0x1010...7D94 — open the role card for holder identities & admin chain.
- 💰 [**`owner()` on Stablecoin**](#c-0x57ab1e0003f623289cd798b1824be09a793e4bec) — 0x57aB...4Bec — held by 0xc07e...0a7d — open the role card for holder identities & admin chain.

</details>


<details>
<summary>⏸️ **Observed: 4 role(s) with pause capability** — Pause surface — assess pause-authority governance. Expand for all roles (each links to its contract card).</summary>

- ⏸️ [**`guardian (Core operator grant)` on Core**](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) — 0xc07e...0a7d — held by 0xA474...74E3 — open the role card for holder identities & admin chain.
- ⏸️ [**`guardian()` on GuardianUpgradeable**](#c-0xa4745e0b1f40ab3dcfd98f381835de591a8974e3) — 0xA474...74E3 — held by 0xFE11...6af6 — open the role card for holder identities & admin chain.
- ⏸️ [**`owner()` on RedemptionHandler**](#c-0x5eeb063d0abefbbc78f576e28d762a16b637a025) — 0x5eeB...A025 — held by 0xc07e...0a7d — open the role card for holder identities & admin chain.
- ⏸️ [**`redemptionHandler` on ResupplyRegistry**](#c-0x10101010e0c3171d894b71b3400668af311e7d94) — 0x1010...7D94 — held by 0x5eeB...A025 — open the role card for holder identities & admin chain.

</details>

- 🔗 [**Observed: supply authority chain on ResupplyPairDeployer**](#c-0x5555555558b7309ecb0fbb23e609ec3c6f74c2ea) — Chain: Core → `pairDeployer (Core operator grant)` → Stablecoin → `owner()` → ResupplyPairDeployer. Controlled by: `owner()`. Assess custody — compromise of this chain could affect root token supply.
- 🔗 [**Observed: supply authority chain on EmissionsController**](#c-0x33333333df05b0d52edd13d230461e5a0f5a4706) — Chain: GovToken → `minter()` → ResupplyRegistry → `insurancePool` → Stablecoin → `operators` → EmissionsController. Controlled by: `owner()`. Assess custody — compromise of this chain could affect root token supply.
- 🔗 [**Observed: supply authority chain on GovToken**](#c-0x419905009e4656fdc02418c7df35b1e61ed5f726) — Chain: ResupplyRegistry → `insurancePool` → Stablecoin → `operators` → GovToken. Controlled by: `endpoint()`, `minter()`, `owner()`. Assess custody — compromise of this chain could affect root token supply.

<details>
<summary>🔓 **11 No-Timelock-in-admin-chain supply finding(s) across 6 contract(s)** — Supply-capable roles with no Timelock in the direct admin chain — a supply-altering call can land in one block once the holder's governance threshold is met. Expand to review each role + holder and verify whether it is a real supply path or a transitive getter-pointer edge. FiRM-lens: no analyst-observable buffer between decision and action.</summary>

- ⚠️ [**No Timelock in admin chain: `endpoint()` on Stablecoin**](#c-0x57ab1e0003f623289cd798b1824be09a793e4bec) — `endpoint()` has SUPPLY capability and is held by: `0x1a44...728c` (Contract). No Timelock contract appears in the direct admin chain — supply-altering calls can land in a single block once the role-holder's governance threshold is met. FiRM-lens: no analyst-observable buffer between decision and action.
- ⚠️ [**No Timelock in admin chain: `operators` on Stablecoin**](#c-0x57ab1e0003f623289cd798b1824be09a793e4bec) — `operators` has SUPPLY capability and is held by: `0x1010...7D94` (Contract). No Timelock contract appears in the direct admin chain — supply-altering calls can land in a single block once the role-holder's governance threshold is met. FiRM-lens: no analyst-observable buffer between decision and action.
- ⚠️ [**No Timelock in admin chain: `borrowLimitController (Core operator grant)` on Core**](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) — `borrowLimitController (Core operator grant)` has SUPPLY capability and is held by: `0x0950...BB7D` (Contract). No Timelock contract appears in the direct admin chain — supply-altering calls can land in a single block once the role-holder's governance threshold is met. FiRM-lens: no analyst-observable buffer between decision and action.
- ⚠️ [**No Timelock in admin chain: `pairDeployer (Core operator grant)` on Core**](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) — `pairDeployer (Core operator grant)` has SUPPLY capability and is held by: `0x5555...C2Ea` (Contract). No Timelock contract appears in the direct admin chain — supply-altering calls can land in a single block once the role-holder's governance threshold is met. FiRM-lens: no analyst-observable buffer between decision and action.
- ⚠️ [**No Timelock in admin chain: `liquidationHandler` on ResupplyRegistry**](#c-0x10101010e0c3171d894b71b3400668af311e7d94) — `liquidationHandler` has SUPPLY capability and is held by: `0x8888...2634` (Contract). No Timelock contract appears in the direct admin chain — supply-altering calls can land in a single block once the role-holder's governance threshold is met. FiRM-lens: no analyst-observable buffer between decision and action.
- ⚠️ [**No Timelock in admin chain: `insurancePool` on ResupplyRegistry**](#c-0x10101010e0c3171d894b71b3400668af311e7d94) — `insurancePool` has SUPPLY capability and is held by: `0x0000...b577` (Contract). No Timelock contract appears in the direct admin chain — supply-altering calls can land in a single block once the role-holder's governance threshold is met. FiRM-lens: no analyst-observable buffer between decision and action.
- ⚠️ [**No Timelock in admin chain: `redemptionOperator()` on RedemptionHandler**](#c-0x5eeb063d0abefbbc78f576e28d762a16b637a025) — `redemptionOperator()` has SUPPLY capability and is held by: `0x3F7C...7E40` (Contract). No Timelock contract appears in the direct admin chain — supply-altering calls can land in a single block once the role-holder's governance threshold is met. FiRM-lens: no analyst-observable buffer between decision and action.
- ⚠️ [**No Timelock in admin chain: `minter()` on GovToken**](#c-0x419905009e4656fdc02418c7df35b1e61ed5f726) — `minter()` has SUPPLY capability and is held by: `0x3333...4706` (Contract). No Timelock contract appears in the direct admin chain — supply-altering calls can land in a single block once the role-holder's governance threshold is met. FiRM-lens: no analyst-observable buffer between decision and action.
- ⚠️ [**No Timelock in admin chain: `endpoint()` on GovToken**](#c-0x419905009e4656fdc02418c7df35b1e61ed5f726) — `endpoint()` has SUPPLY capability and is held by: `0x1a44...728c` (Contract). No Timelock contract appears in the direct admin chain — supply-altering calls can land in a single block once the role-holder's governance threshold is met. FiRM-lens: no analyst-observable buffer between decision and action.
- 🔒 [**No Timelock in admin chain: `registry()` on RedemptionHandler**](#c-0x5eeb063d0abefbbc78f576e28d762a16b637a025) — `registry()` has SUPPLY capability and is held by: `0x1010...7D94` (Contract). No Timelock appears in the admin chain and none is needed: the backing pointer is declared `immutable` in the contract source, so it is fixed at construction and cannot be re-pointed by any key, role or governance action. FiRM-lens: there is no decision to buffer on this edge. The authority of the contract it points AT is assessed on that contract's own card.
- 🔒 [**No Timelock in admin chain: `escrow()` on GovStaker**](#c-0x22222222e9fe38f6f1fc8c61b25228adb4d8b953) — `escrow()` has SUPPLY capability and is held by: `0x9B44...c135` (Contract). No Timelock appears in the admin chain and none is needed: the backing pointer is declared `immutable` in the contract source, so it is fixed at construction and cannot be re-pointed by any key, role or governance action. FiRM-lens: there is no decision to buffer on this edge. The authority of the contract it points AT is assessed on that contract's own card.

</details>

- 🟠 [**Observed: upgrade altered privileged surface on GuardianUpgradeable**](#c-0xa4745e0b1f40ab3dcfd98f381835de591a8974e3) — Upgrade on 2026-03-16 (+1/-0 fn) [+PAUSE]. Review the Upgrade History table to verify intent.
- 🟠 [**Observed: upgrade altered privileged surface on ERC1967Proxy**](#c-0x3f7c15d053ab332d194d0040815e466d34387e40) — Upgrade on 2026-12-18 (+0/-8 fn) [-UPGRADE]. Review the Upgrade History table to verify intent.

<details>
<summary>🔄 **2 volatile parameter(s) observed across 1 contract(s) (≥5 historical changes each)** — Operational tempo signal — high-velocity setters indicate active governance maintenance, oracle keepers, or routinely-tuned risk parameters. Expand to review each parameter's change count and current value; assess against the protocol's stated intent.</summary>

- 🔄 [**Observed: volatile parameter `redemptionHandler` on ResupplyRegistry**](#c-0x10101010e0c3171d894b71b3400668af311e7d94) — `setRedemptionHandler(address _newAddress)` changed 5 times. Current value: `0x5eeB063d0abefBBc78F576E28d762a16b637A025`. Assess change pattern.
- 🔄 [**Observed: volatile parameter `addPair` on ResupplyRegistry**](#c-0x10101010e0c3171d894b71b3400668af311e7d94) — `addPair(address _pairAddress)` changed 22 times. Current value: ``. Assess change pattern.

</details>

- 🌐 [**Observed: 1 off-chain control dependency (governance)**](#sec-off-chain-deps) — Asset has 1 control surface(s) that extend beyond on-chain observability. See the 🌐 Off-Chain Dependencies section for each kind, the on-chain signal the analyst can monitor, the off-chain dependency it relies on, and the recovery path if the off-chain piece fails. Cross-reference against the protocol's stated trust model.
- 🟠 [**Observed: instant Core operator grant `upgradeToAndCall` to 0x82ba...5543 on Core**](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) — `0x82ba27ee62Fc490f81feFCE5AC9C2f238F8b5543` (UpgradeOperator) holds a live `operatorPermissions` grant to call `upgradeToAndCall(address,bytes)` on 0x3F7C...7E40 via `Core.execute` — an authority-critical selector, no authHook, and no timelock on the Core execute path, so it lands in a single tx. FiRM-lens: no analyst-observable buffer between decision and action; grade custody of this holder. Final severity is set analyst-side in critical_parameters.
- 🟠 [**Observed: instant Core operator grant `upgradeToAndCall` to 0x82ba...5543 on Core**](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) — `0x82ba27ee62Fc490f81feFCE5AC9C2f238F8b5543` (UpgradeOperator) holds a live `operatorPermissions` grant to call `upgradeToAndCall(address,bytes)` on 0xA474...74E3 via `Core.execute` — an authority-critical selector, no authHook, and no timelock on the Core execute path, so it lands in a single tx. FiRM-lens: no analyst-observable buffer between decision and action; grade custody of this holder. Final severity is set analyst-side in critical_parameters.

### 🟢 LOW (10)

- 🟢 [**Observed: 8-day Voter-buffered upgrade path on TreasuryManagerUpgradeable**](#c-0x4cf97a55d58aad14c493a46c8151a0bfffb10403) — Upgrades are owned by the Prisma Core, whose `execute` path carries no delay — but no `operatorPermissions` grant exists for this proxy's upgrade selector, so the only route is a Voter proposal (>=8-day vote + executionDelay). That voting window is the analyst-observable buffer; no separate TimelockController is present. Note: the ops-Safe `setVoter` grant can collapse this buffer to a single tx — surfaced separately as the Core `setVoter` grant / critical_parameters #1.
- 🟢 [**Supply authority gated by Voter buffer: `owner()` on Stablecoin**](#c-0x57ab1e0003f623289cd798b1824be09a793e4bec) — `owner()` has SUPPLY capability owned by the Prisma Core, but no `operatorPermissions` grant exists for its selector(s) — the only route is a Voter proposal (>=8-day vote + executionDelay), a real analyst-observable buffer even though `Core.execute` itself is instant. No separate TimelockController is present — the voting period IS the buffer. Note: the ops-Safe `setVoter` grant can collapse it to a single tx (surfaced separately as the Core `setVoter` grant / critical_parameters #1).
- 🟢 [**Supply authority gated by Voter buffer: `owner()` on ResupplyRegistry**](#c-0x10101010e0c3171d894b71b3400668af311e7d94) — `owner()` has SUPPLY capability owned by the Prisma Core, but no `operatorPermissions` grant exists for its selector(s) — the only route is a Voter proposal (>=8-day vote + executionDelay), a real analyst-observable buffer even though `Core.execute` itself is instant. No separate TimelockController is present — the voting period IS the buffer. Note: the ops-Safe `setVoter` grant can collapse it to a single tx (surfaced separately as the Core `setVoter` grant / critical_parameters #1).
- 🟢 [**Supply authority gated by Voter buffer: `owner()` on PairAdder**](#c-0x09500002956877b910acec25c4b4dd57950e1d27) — `owner()` has SUPPLY capability owned by the Prisma Core, but no `operatorPermissions` grant exists for its selector(s) — the only route is a Voter proposal (>=8-day vote + executionDelay), a real analyst-observable buffer even though `Core.execute` itself is instant. No separate TimelockController is present — the voting period IS the buffer. Note: the ops-Safe `setVoter` grant can collapse it to a single tx (surfaced separately as the Core `setVoter` grant / critical_parameters #1).
- 🟢 [**Supply authority gated by Voter buffer: `owner()` on ResupplyPairDeployer**](#c-0x5555555558b7309ecb0fbb23e609ec3c6f74c2ea) — `owner()` has SUPPLY capability owned by the Prisma Core, but no `operatorPermissions` grant exists for its selector(s) — the only route is a Voter proposal (>=8-day vote + executionDelay), a real analyst-observable buffer even though `Core.execute` itself is instant. No separate TimelockController is present — the voting period IS the buffer. Note: the ops-Safe `setVoter` grant can collapse it to a single tx (surfaced separately as the Core `setVoter` grant / critical_parameters #1).
- 🟢 [**Supply authority gated by Voter buffer: `owner()` on LiquidationHandler**](#c-0x88888888c227c36401493ed9f3e3dcc3800b2634) — `owner()` has SUPPLY capability owned by the Prisma Core, but no `operatorPermissions` grant exists for its selector(s) — the only route is a Voter proposal (>=8-day vote + executionDelay), a real analyst-observable buffer even though `Core.execute` itself is instant. No separate TimelockController is present — the voting period IS the buffer. Note: the ops-Safe `setVoter` grant can collapse it to a single tx (surfaced separately as the Core `setVoter` grant / critical_parameters #1).
- 🟢 [**Supply authority gated by Voter buffer: `owner()` on PriceWatcher**](#c-0xaaaa0013e2ec451f76816d1e0a02aba596dd9251) — `owner()` has SUPPLY capability owned by the Prisma Core, but no `operatorPermissions` grant exists for its selector(s) — the only route is a Voter proposal (>=8-day vote + executionDelay), a real analyst-observable buffer even though `Core.execute` itself is instant. No separate TimelockController is present — the voting period IS the buffer. Note: the ops-Safe `setVoter` grant can collapse it to a single tx (surfaced separately as the Core `setVoter` grant / critical_parameters #1).
- 🟢 [**Supply authority gated by Voter buffer: `owner()` on GovToken**](#c-0x419905009e4656fdc02418c7df35b1e61ed5f726) — `owner()` has SUPPLY capability owned by the Prisma Core, but no `operatorPermissions` grant exists for its selector(s) — the only route is a Voter proposal (>=8-day vote + executionDelay), a real analyst-observable buffer even though `Core.execute` itself is instant. No separate TimelockController is present — the voting period IS the buffer. Note: the ops-Safe `setVoter` grant can collapse it to a single tx (surfaced separately as the Core `setVoter` grant / critical_parameters #1).
- 🟢 [**Supply authority gated by Voter buffer: `owner()` on EmissionsController**](#c-0x33333333df05b0d52edd13d230461e5a0f5a4706) — `owner()` has SUPPLY capability owned by the Prisma Core, but no `operatorPermissions` grant exists for its selector(s) — the only route is a Voter proposal (>=8-day vote + executionDelay), a real analyst-observable buffer even though `Core.execute` itself is instant. No separate TimelockController is present — the voting period IS the buffer. Note: the ops-Safe `setVoter` grant can collapse it to a single tx (surfaced separately as the Core `setVoter` grant / critical_parameters #1).
- 🔒 [**Observed: contract upgraded to immutable on ERC1967Proxy**](#c-0x3f7c15d053ab332d194d0040815e466d34387e40) — Most recent upgrade on 2026-12-18 removed the upgrade function — proxy can no longer be pointed at a new implementation. Verify the admin surrendered control intentionally.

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
<a id="c-0x57ab1e0003f623289cd798b1824be09a793e4bec"></a>
## Stablecoin `0x57aB1E0003F623289CD798B1824Be09a793e4Bec`

*6 roles · 4 members · 11 functions*

🔒 **Immutable References:** `oApp()` → reUSD (Stablecoin), `core()` → Core

#### 🌉 LayerZero v2 — Cross-chain Verifier (DVN) Config

> Endpoint `0x1a44...728c` · 0 peer(s)

> _No peers configured — OFT surface exists but is dormant._

### 🟠 `endpoint()`

**Privileged write functions:**  
**Capabilities:** 💰 **SUPPLY**
- `send(SendParam calldata _sendParam, MessagingFee calldata _fee, address _refundAddress)` — Executes the send operation. - nativeFee: The native fee. `[SUPPLY]`

**Members (1):**

| Address | Name / Type | Risk | Granted | Source | Details |
|---|---|---|---|---|---|
| `0x1a44076050125825900e736c501f859c50fE728c` | [↳ EndpointV2](#c-0x1a44076050125825900e736c501f859c50fe728c) | 🟠 HIGH | — | Storage only |  |

### 🟠 `operators`

**Hash:** `bfs_seed:operators`  
**Privileged write functions:**  
**Capabilities:** 💰 **SUPPLY**
- `operators` — ResupplyRegistry — the SOLE reUSD mint operator (reUSD.operators[Registry]==true, SetOperator event block 22034895, never changed). All 19 ResupplyPair CDP markets mint reUSD by routing through this contract's `mint()` (regPair gate); Registry itself is the BFS root that unlocks InsurancePool, RedemptionHandler, LiquidationHandler, GuardianUpgradeable, UpgradeOperator, both oracles, BorrowLimitController, PairAdder, ResupplyPairDeployer, and all 19 pairs.
 `[SUPPLY]`

**Members (1):**

| Address | Name / Type | Risk | Granted | Source | Details |
|---|---|---|---|---|---|
| `0x10101010E0C3171D894B71B3400668aF311e7D94` | [↳ ResupplyRegistry](#c-0x10101010e0c3171d894b71b3400668af311e7d94) | 🟠 HIGH | — | Storage only |  |

### 🟠 `owner()`

**Privileged write functions:**  
**Capabilities:** 💰 **SUPPLY**
- `setOperator(address _operator, bool _valid)`
- `mint(address _to, uint256 _amount)` — (auto) Create new tokens, increasing total supply `[SUPPLY]`
- `renounceOwnership()` — Leaves the contract without owner. It will not be possible to call `onlyOwner` functions. Can only be called by the current owner.
- `transferOwnership(address newOwner)` — Transfers ownership of the contract to a new account (`newOwner`). Can only be called by the current owner.
- `setMsgInspector(address _msgInspector)` — Sets the message inspector address for the OFT. This is an optional contract that can be used to inspect both 'message' and 'options'.
- `setEnforcedOptions(EnforcedOptionParam[] calldata _enforcedOptions)` — Sets the enforced options for specific endpoint and message type combinations. Only the owner/admin of the OApp can call this function.
- `setPreCrime(address _preCrime)` — Sets the preCrime contract address. /
- `setPeer(uint32 _eid, bytes32 _peer)` — Sets the peer address (OApp instance) for a corresponding endpoint. Only the owner/admin of the OApp can call this function.
- `setDelegate(address _delegate)` — Sets the delegate address for the OApp. Only the owner/admin of the OApp can call this function.

**Members (1):**

| Address | Name / Type | Risk | Granted | Source | Details |
|---|---|---|---|---|---|
| `0xc07e000044F95655c11fda4cD37F70A94d7e0a7d` | [↳ Core](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) | 🟠 HIGH | — | Storage+Events |  |

#### 🔧 Permissioned Parameters

**`msgInspector`** ❄️ **DORMANT**

> This parameter has never been changed since deployment.

| Field | Value |
|---|---|
| Current Value | `0x0000000000000000000000000000000000000000` |
| Setter | `setMsgInspector(address _msgInspector)` |
| Gated by | `owner()` |
| Tags | — |
| Last changed | — |
| Changed by | — |
| Total changes | 0 ❄️ |

**`operators`** *(per-asset)*

| Asset | Current Value |
|---|---|
| ResupplyRegistry `0x1010...7D94` | `True` |

| Field | Value |
|---|---|
| Setter | `setOperator(address _operator, bool _valid)` |
| Gated by | `owner()` |
| Tags | — |
| Last changed | 2025-03-13 |
| Changed by | `0x1101...A9D4` (EOA) |
| Total changes | 1 |

**Recent changes:**

| # | Asset | Value | Set By | Date |
|---|---|---|---|---|
| 1 | ResupplyRegistry | `—` | `0x1101...A9D4` (EOA) | 2025-03-13 |

**`preCrime`** ❄️ **DORMANT**

> This parameter has never been changed since deployment.

| Field | Value |
|---|---|
| Current Value | `0x0000000000000000000000000000000000000000` |
| Setter | `setPreCrime(address _preCrime)` |
| Gated by | `owner()` |
| Tags | — |
| Last changed | — |
| Changed by | — |
| Total changes | 0 ❄️ |

#### 💰 Supply Actions

_Mint / redeem / burn call tracking — last 5 calls per function, total counts preserved._

**`mint`** *(per-asset)* ❄️ **DORMANT** 🔴 **SILENT** *(no event)*

> 🔴 **Silent setter** — no change event emitted. History reconstructed from calldata (txlist, Safe, Timelock, Governor); pre-governance eras may be missing.

> This parameter has never been changed since deployment.

| Field | Value |
|---|---|
| Setter | `mint(address _to, uint256 _amount)` |
| Gated by | `owner()` |
| Tags | `SUPPLY` |
| Last called | — |
| Called by | — |
| Total calls | 0 ❄️ |

**`send`** *(per-asset)* ❄️ **DORMANT** 🔴 **SILENT** *(no event)*

> 🔴 **Silent setter** — no change event emitted. History reconstructed from calldata (txlist, Safe, Timelock, Governor); pre-governance eras may be missing.

> This parameter has never been changed since deployment.

| Field | Value |
|---|---|
| Setter | `send(SendParam calldata _sendParam, MessagingFee calldata _fee, address _refundAddress)` |
| Gated by | `endpoint()` |
| Tags | `SUPPLY` |
| Last called | — |
| Called by | — |
| Total calls | 0 ❄️ |

---
<a id="c-0x1a44076050125825900e736c501f859c50fe728c"></a>
## > EndpointV2 `0x1a44076050125825900e736c501f859c50fE728c`

> *0 roles · 0 members · 0 functions*

> > 🍃 **Shared infrastructure** (LayerZero EndpointV2) — reachable from the root contract but not specific to this protocol. BFS expansion stopped here; this contract's `owner()` / `delegate()` / role members are NOT followed into the dependency graph because they reflect the infrastructure's own governance, not the protocol's authority surface.

> > 💰 **Inherited supply authority** — holds `endpoint()` on **Stablecoin**. Access controls on this contract gate root token supply.

> _No roles detected._

---
<a id="c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d"></a>
## > Core `0xc07e000044F95655c11fda4cD37F70A94d7e0a7d`

> *13 roles · 9 members · 27 functions*

> > 🗳️ **Prisma-style Core authority hub** — the supreme authority is `voter` = [Voter](#c-0x11111111063874ce8dc6232cb5c1c849359476e6) `0x1111...76E6` (unrestricted `execute`: can make ANY call as Core). Beyond the voter, 24 scoped operator grant(s) let non-voter callers invoke specific selectors via `Core.execute`; **2** target an authority-critical selector (setVoter / upgrade / setOperatorPermissions) — surfaced individually in Analyst Focus Areas.
> >
> > `voter` has been reassigned 6 time(s) since deploy (latest at block 22807328).
> >
> > **📋 Operator grants:**
> >
> > | Holder | May call | On target | AuthHook | Used |
> > |---|---|---|---|---|
> > | [VeCrvOperator](#c-0x03e1538d33778c3711a075af99fc75fcb31ed341) | `0x1cff79cd` | `0x490b...2F7e` | none | 16× |
> > | [PairAdder](#c-0x09500002956877b910acec25c4b4dd57950e1d27) | `0xc2b7bbb6` | [ResupplyRegistry](#c-0x10101010e0c3171d894b71b3400668af311e7d94) | none | never |
> > | [BorrowLimitController](#c-0x0950000465476f4470e74aed93e7dd414012bb7d) | `0xe7a33174` | *any* | none | never |
> > | [TreasuryManagerUpgradeable](#c-0x4cf97a55d58aad14c493a46c8151a0bfffb10403) | `0x10a76fb1` | `0x4444...8324` | none | 32× |
> > | [TreasuryManagerUpgradeable](#c-0x4cf97a55d58aad14c493a46c8151a0bfffb10403) | `0x175fadbe` | `0x4444...8324` | none | 32× |
> > | [TreasuryManagerUpgradeable](#c-0x4cf97a55d58aad14c493a46c8151a0bfffb10403) | `0x1cff79cd` | `0x4444...8324` | none | 6× |
> > | [TreasuryManagerUpgradeable](#c-0x4cf97a55d58aad14c493a46c8151a0bfffb10403) | `0x2961320c` | `0x4444...8324` | none | 32× |
> > | [TreasuryManagerUpgradeable](#c-0x4cf97a55d58aad14c493a46c8151a0bfffb10403) | `0x803f22de` | `0x4444...8324` | none | 26× |
> > | [TreasuryManagerUpgradeable](#c-0x4cf97a55d58aad14c493a46c8151a0bfffb10403) | `0x8afbcf96` | `0x4444...8324` | none | 32× |
> > | [TreasuryManagerUpgradeable](#c-0x4cf97a55d58aad14c493a46c8151a0bfffb10403) | `0xab23c345` | `0x4444...8324` | none | 32× |
> > | [TreasuryManagerUpgradeable](#c-0x4cf97a55d58aad14c493a46c8151a0bfffb10403) | `0x175fadbe` | `0xfdCE...CBF8` | none | never |
> > | [TreasuryManagerUpgradeable](#c-0x4cf97a55d58aad14c493a46c8151a0bfffb10403) | `0xf5537ede` | `0xfdCE...CBF8` | none | never |
> > | [UpgradeOperator](#c-0x82ba27ee62fc490f81fefce5ac9c2f238f8b5543) | `upgradeToAndCall(address,bytes)` ⚠️ | [ERC1967Proxy](#c-0x3f7c15d053ab332d194d0040815e466d34387e40) | none | 3× |
> > | [UpgradeOperator](#c-0x82ba27ee62fc490f81fefce5ac9c2f238f8b5543) | `upgradeToAndCall(address,bytes)` ⚠️ | [GuardianUpgradeable](#c-0xa4745e0b1f40ab3dcfd98f381835de591a8974e3) | none | 2× |
> > | [GuardianUpgradeable](#c-0xa4745e0b1f40ab3dcfd98f381835de591a8974e3) | `0x193e3f0a` | *any* | none | never |
> > | [GuardianUpgradeable](#c-0xa4745e0b1f40ab3dcfd98f381835de591a8974e3) | `0x398d2ce9` | *any* | none | never |
> > | [GuardianUpgradeable](#c-0xa4745e0b1f40ab3dcfd98f381835de591a8974e3) | `0x48741376` | *any* | none | never |
> > | [GuardianUpgradeable](#c-0xa4745e0b1f40ab3dcfd98f381835de591a8974e3) | `0x8456cb59` | *any* | none | never |
> > | [GuardianUpgradeable](#c-0xa4745e0b1f40ab3dcfd98f381835de591a8974e3) | `0x9265a7d5` | *any* | none | never |
> > | [GuardianUpgradeable](#c-0xa4745e0b1f40ab3dcfd98f381835de591a8974e3) | `0xaec35fdb` | *any* | none | never |
> > | [GuardianUpgradeable](#c-0xa4745e0b1f40ab3dcfd98f381835de591a8974e3) | `0xc91b040f` | *any* | none | never |
> > | [GuardianUpgradeable](#c-0xa4745e0b1f40ab3dcfd98f381835de591a8974e3) | `0xe0a8f6f5` | *any* | none | never |
> > | [GuardianUpgradeable](#c-0xa4745e0b1f40ab3dcfd98f381835de591a8974e3) | `0x4ea63d4b` | [InsurancePool](#c-0x00000000efe883b3304aff71eacf72dbc3e1b577) | none | never |
> > | [GuardianUpgradeable](#c-0xa4745e0b1f40ab3dcfd98f381835de591a8974e3) | `0x9b2ea4bd` | [ResupplyRegistry](#c-0x10101010e0c3171d894b71b3400668af311e7d94) | none | 2× |

> > 💰 **Inherited supply authority** — holds `owner()` on **Stablecoin**. Access controls on this contract gate root token supply.

> 🔒 **Immutable References:** `voter — Core supreme authority (unrestricted execute)` → Voter

### > 🟠 `borrowLimitController (Core operator grant)`

> **Hash:** `bfs_seed:borrowLimitController (Core operator grant)`  
> **Privileged write functions:**  
> **Capabilities:** ⚙️ **CONFIG** 💰 **SUPPLY**
> - `operatorPermissions[BorrowLimitController][*][setBorrowLimit]` — BorrowLimitController — per-market debt-ceiling ramp control = reUSD mint capacity per market. Maps directly to the README's "mint inflation" harm vector. Already critical_parameters lever #5.
 `[SUPPLY, CONFIG]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x0950000465476F4470e74AeD93E7dd414012BB7D` | [↳ BorrowLimitController](#c-0x0950000465476f4470e74aed93e7dd414012bb7d) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `pairDeployer (Core operator grant)`

> **Hash:** `bfs_seed:pairDeployer (Core operator grant)`  
> **Privileged write functions:**  
> **Capabilities:** 💰 **SUPPLY** ⬆️ **UPGRADE**
> - `operatorPermissions[...][ResupplyPairDeployer][setCreationCode]` — ResupplyPairDeployer — setCreationCode sets the bytecode template for EVERY FUTURE CDP market; deploy()/deployWithDefaultConfig create new markets. Maps to "mint inflation" for future markets. Already critical_parameters lever #6.
 `[SUPPLY, UPGRADE]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x5555555558B7309ecB0FbB23e609ec3c6f74C2Ea` | [↳ ResupplyPairDeployer](#c-0x5555555558b7309ecb0fbb23e609ec3c6f74c2ea) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `upgradeOperator (Core operator grant)`

> **Hash:** `bfs_seed:upgradeOperator (Core operator grant)`  
> **Privileged write functions:**  
> **Capabilities:** ⬆️ **UPGRADE**
> - `operatorPermissions[UpgradeOperator][*][upgradeToAndCall]` — UpgradeOperator — the instant, no-timelock upgrade grant on GuardianUpgradeable + RedemptionOperator (manager = the 3-of-5 ops Safe). Maps directly to the README's "proxy upgrade" harm vector; this is the single most dangerous lever after setVoter. Already critical_parameters lever #2 (CRITICAL).
 `[UPGRADE]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x82ba27ee62Fc490f81feFCE5AC9C2f238F8b5543` | [↳ UpgradeOperator](#c-0x82ba27ee62fc490f81fefce5ac9c2f238f8b5543) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `guardian (Core operator grant)`

> **Hash:** `bfs_seed:guardian (Core operator grant)`  
> **Privileged write functions:**  
> **Capabilities:** ⚙️ **CONFIG** ⏸️ **PAUSE**
> - `operatorPermissions[UpgradeOperator][GuardianUpgradeable][pauseAllPairs...]` — GuardianUpgradeable proxy — global pauseAllPairs/pausePair, updateRedemptionGuardSettings, setRegistryAddress (repoints unguarded registry handler pointers instantly). Maps to forced-pause + fee-manipulation-adjacent vectors. Already critical_parameters lever #7. Reached via Core's operatorPermissions grant graph (Gap B in the cycle-1 debrief — not source-modeled by the scanner at all; documented here as the pragmatic fix).
 `[PAUSE, CONFIG]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xA4745e0B1F40ab3DCFD98F381835De591a8974E3` | [↳ ERC1967Proxy](#c-0xa4745e0b1f40ab3dcfd98f381835de591a8974e3) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `redemptionOperator (Core-owned)`

> **Hash:** `bfs_seed:redemptionOperator (Core-owned)`  
> **Privileged write functions:**  
> **Capabilities:** ⚙️ **CONFIG**
> - `owner() [RedemptionOperator.setManager/setApprovedCaller/sweep]` — RedemptionOperator — automated flash-loan arb/redemption-execution bot. Its own privileged surface is Core-gated setManager/setApprovedCaller/sweep (manager == the same 3-of-5 ops Safe, live-verified 2026-07-21); executeRedemption itself TRIGGERS A BURN via RedemptionHandler.redeemFromPair (anti-dilutive, not a mint path). Catalogued fresh this cycle (source query via the proxy address returned an unrelated "FreeTunnelHub" bundle — an Etherscan auto-match artifact; querying the impl address 0x67ba21ea... directly returned the correct verified RedemptionOperator source, cross-confirmed via live owner()==Core and registry()==ResupplyRegistry). Lower severity than the other 7 entries here (no direct SUPPLY/PAUSE/BLACKLIST of its own) but directly touches the redemption flow, so included for completeness.
 `[CONFIG]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x3F7C15d053Ab332D194D0040815E466d34387E40` | [↳ ERC1967Proxy](#c-0x3f7c15d053ab332d194d0040815e466d34387e40) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `Core operator grant (1 grant(s): 0x1cff79cd)`

> **Hash:** `core_operator_0x03e1538d33778c3711a075af99fc75fcb31ed341`  
> **Privileged write functions:**
> - `0x1cff79cd` — Core operator grant: may call `0x1cff79cd` on 0x490b...2F7e via Core.execute, used 16×.

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x03E1538D33778C3711A075AF99FC75FCb31Ed341` | [↳ VeCrvOperator](#c-0x03e1538d33778c3711a075af99fc75fcb31ed341) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `Core operator grant (1 grant(s): 0xc2b7bbb6)`

> **Hash:** `core_operator_0x09500002956877b910acec25c4b4dd57950e1d27`  
> **Privileged write functions:**
> - `0xc2b7bbb6` — Core operator grant: may call `0xc2b7bbb6` on 0x1010...7D94 via Core.execute, never used.

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x09500002956877b910ACEc25C4b4dd57950e1D27` | [↳ PairAdder](#c-0x09500002956877b910acec25c4b4dd57950e1d27) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `Core operator grant (1 grant(s): 0xe7a33174)`

> **Hash:** `core_operator_0x0950000465476f4470e74aed93e7dd414012bb7d`  
> **Privileged write functions:**
> - `0xe7a33174` — Core operator grant: may call `0xe7a33174` on any target via Core.execute, never used.

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x0950000465476F4470e74AeD93E7dd414012BB7D` | [↳ BorrowLimitController](#c-0x0950000465476f4470e74aed93e7dd414012bb7d) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `Core operator grant (10 grant(s): 0x193e3f0a, 0x398d2ce9, 0x48741376, 0x8456cb59 …)`

> **Hash:** `core_operator_0xa4745e0b1f40ab3dcfd98f381835de591a8974e3`  
> **Privileged write functions:**
> - `0x193e3f0a` — Core operator grant: may call `0x193e3f0a` on any target via Core.execute, never used.
> - `0x398d2ce9` — Core operator grant: may call `0x398d2ce9` on any target via Core.execute, never used.
> - `0x48741376` — Core operator grant: may call `0x48741376` on any target via Core.execute, never used.
> - `0x8456cb59` — Core operator grant: may call `0x8456cb59` on any target via Core.execute, never used.
> - `0x9265a7d5` — Core operator grant: may call `0x9265a7d5` on any target via Core.execute, never used.
> - `0xaec35fdb` — Core operator grant: may call `0xaec35fdb` on any target via Core.execute, never used.
> - `0xc91b040f` — Core operator grant: may call `0xc91b040f` on any target via Core.execute, never used.
> - `0xe0a8f6f5` — Core operator grant: may call `0xe0a8f6f5` on any target via Core.execute, never used.
> - `0x4ea63d4b` — Core operator grant: may call `0x4ea63d4b` on 0x0000...b577 via Core.execute, never used.
> - `0x9b2ea4bd` — Core operator grant: may call `0x9b2ea4bd` on 0x1010...7D94 via Core.execute, used 2×.

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xA4745e0B1F40ab3DCFD98F381835De591a8974E3` | [↳ ERC1967Proxy](#c-0xa4745e0b1f40ab3dcfd98f381835de591a8974e3) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `Core operator grant (2 grant(s): upgradeToAndCall)`

> **Hash:** `core_operator_0x82ba27ee62fc490f81fefce5ac9c2f238f8b5543`  
> **Privileged write functions:**
> - `upgradeToAndCall(address,bytes)` — Core operator grant: may call `upgradeToAndCall(address,bytes)` on 0x3F7C...7E40 via Core.execute, used 3×.
> - `upgradeToAndCall(address,bytes)` — Core operator grant: may call `upgradeToAndCall(address,bytes)` on 0xA474...74E3 via Core.execute, used 2×.

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x82ba27ee62Fc490f81feFCE5AC9C2f238F8b5543` | [↳ UpgradeOperator](#c-0x82ba27ee62fc490f81fefce5ac9c2f238f8b5543) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `Core operator grant (9 grant(s): 0x10a76fb1, 0x175fadbe, 0x1cff79cd, 0x2961320c …)`

> **Hash:** `core_operator_0x4cf97a55d58aad14c493a46c8151a0bfffb10403`  
> **Privileged write functions:**
> - `0x10a76fb1` — Core operator grant: may call `0x10a76fb1` on 0x4444...8324 via Core.execute, used 32×.
> - `0x175fadbe` — Core operator grant: may call `0x175fadbe` on 0x4444...8324 via Core.execute, used 32×.
> - `0x1cff79cd` — Core operator grant: may call `0x1cff79cd` on 0x4444...8324 via Core.execute, used 6×.
> - `0x2961320c` — Core operator grant: may call `0x2961320c` on 0x4444...8324 via Core.execute, used 32×.
> - `0x803f22de` — Core operator grant: may call `0x803f22de` on 0x4444...8324 via Core.execute, used 26×.
> - `0x8afbcf96` — Core operator grant: may call `0x8afbcf96` on 0x4444...8324 via Core.execute, used 32×.
> - `0xab23c345` — Core operator grant: may call `0xab23c345` on 0x4444...8324 via Core.execute, used 32×.
> - `0x175fadbe` — Core operator grant: may call `0x175fadbe` on 0xfdCE...CBF8 via Core.execute, never used.
> - `0xf5537ede` — Core operator grant: may call `0xf5537ede` on 0xfdCE...CBF8 via Core.execute, never used.

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x4CF97a55d58Aad14C493A46C8151a0BFffb10403` | [↳ ERC1967Proxy](#c-0x4cf97a55d58aad14c493a46c8151a0bfffb10403) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `voter()`

> **Privileged write functions:**
> - `execute(address target, bytes calldata data)` — Execute an arbitrary function call using this contract Callable via the voter, or any operator with explicit permission.

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x11111111063874cE8dC6232cb5C1C849359476E6` | [↳ Voter](#c-0x11111111063874ce8dc6232cb5c1c849359476e6) | 🟠 HIGH | — | Storage+Events |  |

---
<a id="c-0x10101010e0c3171d894b71b3400668af311e7d94"></a>
## > ResupplyRegistry `0x10101010E0C3171D894B71B3400668aF311e7D94`

> *17 roles · 14 members · 18 functions*

> > 💰 **Inherited supply authority** — holds `operators` on **Stablecoin**. Access controls on this contract gate root token supply.

> 🔒 **Immutable References:** `core()` → Core, `govToken()` → RSUP (GovToken)

### > 🟢 `insurancePool`

> **Hash:** `bfs_seed:insurancePool`  
> **Privileged write functions:**  
> **Capabilities:** ⚙️ **CONFIG** 💰 **SUPPLY**
> - `insurancePool` — InsurancePool — the CDP bad-debt backstop (burnAssets is anti-dilutive SUPPLY-burn; setWithdrawTimers/setMinimumHeldAssets are CONFIG governing how much of the buffer is usable when a liquidation actually fires). Directly determines post-liquidation solvency — the same mechanism that absorbed the June-2025 exploit's bad debt.
 `[SUPPLY, CONFIG]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x00000000efe883b3304aFf71eaCf72Dbc3e1b577` | [↳ reIP (InsurancePool)](#c-0x00000000efe883b3304aff71eacf72dbc3e1b577) | 🟢 LOW | — | Storage only |  |

### > 🟠 `liquidationHandler`

> **Hash:** `bfs_seed:liquidationHandler`  
> **Privileged write functions:**  
> **Capabilities:** ⚙️ **CONFIG** 💰 **SUPPLY**
> - `liquidationHandler` — LiquidationHandler — the liquidation engine; unbounded setLiquidationIncentive (economic CONFIG) and distributeCollateralAndClearDebt (Core-gated force-burn of bad debt). Directly maps to CDP solvency / collateral-integrity — the mechanism that determines whether reUSD stays fully backed after a liquidation event.
 `[SUPPLY, CONFIG]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x88888888c227c36401493Ed9F3e3Dcc3800B2634` | [↳ LiquidationHandler](#c-0x88888888c227c36401493ed9f3e3dcc3800b2634) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `owner()`

> **Privileged write functions:**  
> **Capabilities:** ⚙️ **CONFIG** 💰 **SUPPLY**
> - `setL2Manager(address _newAddress)`
> - `setLiquidationHandler(address _newAddress)`
> - `setFeeDeposit(address _newAddress)` `[CONFIG]`
> - `setRedemptionHandler(address _newAddress)`
> - `setInsurancePool(address _newAddress)`
> - `setRewardHandler(address _newAddress)`
> - `setStaker(address _newAddress)`
> - `setTreasury(address _newAddress)` `[CONFIG]`
> - `setVestManager(address _newAddress)`
> - `addPair(address _pairAddress)` — The ```addPair``` function adds a pair to the registry and ensures a unique name `[SUPPLY]`
> - `setDefaultSwappers(address[] memory _swappers)` — The ```setDefaultSwappers``` function is used to set default list of approved swappers
> - `setAddress(string memory key, address addr)` — Generic address setter for the registry Cannot use for protected keys, since they are already assigned to specific variables
> - `withdrawTo(address _asset, uint256 _amount, address _to)`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xc07e000044F95655c11fda4cD37F70A94d7e0a7d` | [↳ Core](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `priceWatcher (PRICE_WATCHER registry key)`

> **Hash:** `bfs_seed:priceWatcher (PRICE_WATCHER registry key)`  
> **Privileged write functions:**  
> **Capabilities:** ⚙️ **CONFIG**
> - `getAddress("PRICE_WATCHER")` — Time-weighted discount used for pair interest-rate sizing (NOT reUSD's peg price). Its own oracle() pointer is STALE vs the live REUSD_ORACLE (Q-07); followed so the scanner tracks it on-chain each scan and surfaces any change.
 `[CONFIG]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xAaaa0013e2ec451F76816d1e0a02ABA596dd9251` | [↳ PriceWatcher](#c-0xaaaa0013e2ec451f76816d1e0a02aba596dd9251) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `redemptionHandler`

> **Hash:** `bfs_seed:redemptionHandler`  
> **Privileged write functions:**  
> **Capabilities:** ⚙️ **CONFIG** ⏸️ **PAUSE**
> - `redemptionHandler` — RedemptionHandler — reUSD's ENTIRE peg-defense mechanism. updateGuardSettings can disable permissionless below-peg redemption outright (forced-pause-equivalent on the exit path); setBaseRedemptionFee can raise the redemption haircut to 100% (fee-manipulation vector). Maps directly to two of the README's five harm vectors. Already critical_parameters lever #8.
 `[PAUSE, CONFIG]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x5eeB063d0abefBBc78F576E28d762a16b637A025` | [↳ RedemptionHandler](#c-0x5eeb063d0abefbbc78f576e28d762a16b637a025) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `reusdOracle (REUSD_ORACLE registry key)`

> **Hash:** `bfs_seed:reusdOracle (REUSD_ORACLE registry key)`  
> **Privileged write functions:**  
> **Capabilities:** ⚙️ **CONFIG**
> - `getAddress("REUSD_ORACLE")` — reUSD's canonical price feed (Curve reUSD/scrvUSD pool EMA, floored ~0.99 by the redemption fee). Claimed FULLY IMMUTABLE (zero setters, compile-time constant deps) at recon; followed here so the scanner re-verifies that on-chain each scan (no proxy / no setters / no roles) rather than trusting a one-time source read — reUSD's own price source is high-interest. The REUSD_ORACLE registry pointer that selects it is a guardedRegistryKey, repointable ONLY by Core (8-day Voter / setVoter, no instant operator grant).
 `[CONFIG]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x3A1E320f289eeF2636B6D7Aa5C0f9202ee9928e4` | [↳ ReusdOracle](#c-0x3a1e320f289eef2636b6d7aa5c0f9202ee9928e4) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `feeDeposit()` · 📋 operational


> **Members (1):**

> | Address | Name / Type | Granted | Source | Details |
> |---|---|---|---|---|
> | `0x07Ad4630985ADe5B5307806C43E57e0A9A932C52` | FeeDeposit | — | Storage only |  |

### > 🟢 `insurancePool()` · 📋 operational


> **Members (1):**

> | Address | Name / Type | Granted | Source | Details |
> |---|---|---|---|---|
> | `0x00000000efe883b3304aFf71eaCf72Dbc3e1b577` | [↳ reIP (InsurancePool)](#c-0x00000000efe883b3304aff71eacf72dbc3e1b577) | — | Storage only |  |

### > 🟠 `liquidationHandler()` · 📋 operational


> **Members (1):**

> | Address | Name / Type | Granted | Source | Details |
> |---|---|---|---|---|
> | `0x63AF37417932581722c7cEeD80Cc803F018949bb` | LiquidationHandler | — | Storage only |  |

### > 🟠 `redemptionHandler()` · 📋 operational


> **Members (1):**

> | Address | Name / Type | Granted | Source | Details |
> |---|---|---|---|---|
> | `0x5eeB063d0abefBBc78F576E28d762a16b637A025` | [↳ RedemptionHandler](#c-0x5eeb063d0abefbbc78f576e28d762a16b637a025) | — | Storage only |  |

### > 🟠 `rewardHandler()` · 📋 operational


> **Members (1):**

> | Address | Name / Type | Granted | Source | Details |
> |---|---|---|---|---|
> | `0x74747408065d6A85DFf07D23F22C921Ce7D0b4B1` | RewardHandler | — | Storage only |  |

### > 🟠 `staker()` · 📋 operational


> **Members (1):**

> | Address | Name / Type | Granted | Source | Details |
> |---|---|---|---|---|
> | `0x22222222E9fE38F6f1FC8C61b25228adB4D8B953` | [↳ GovStaker](#c-0x22222222e9fe38f6f1fc8c61b25228adb4d8b953) | — | Storage only |  |

### > 🟠 `treasury()` · 📋 operational


> **Members (1):**

> | Address | Name / Type | Granted | Source | Details |
> |---|---|---|---|---|
> | `0x4444444455bF42de586A88426E5412971eA48324` | Treasury | — | Storage only |  |

### > 🟠 `vestManager()` · 📋 operational


> **Members (1):**

> | Address | Name / Type | Granted | Source | Details |
> |---|---|---|---|---|
> | `0x6666666677B06CB55EbF802BB12f8876360f919c` | VestManager | — | Storage only |  |

> #### 🔧 Permissioned Parameters

> **`feeDeposit`**

> | Field | Value |
> |---|---|
> | Current Value | `0x07Ad4630985ADe5B5307806C43E57e0A9A932C52` |
> | Setter | `setFeeDeposit(address _newAddress)` |
> | Gated by | `owner()` |
> | Tags | `CONFIG` |
> | Last changed | — |
> | Changed by | — |
> | Total changes | 1 |

> **`insurancePool`**

> | Field | Value |
> |---|---|
> | Current Value | `0x00000000efe883b3304aFf71eaCf72Dbc3e1b577` |
> | Setter | `setInsurancePool(address _newAddress)` |
> | Gated by | `owner()` |
> | Tags | — |
> | Last changed | — |
> | Changed by | — |
> | Total changes | 1 |

> **`liquidationHandler`**

> | Field | Value |
> |---|---|
> | Current Value | `0x63AF37417932581722c7cEeD80Cc803F018949bb` |
> | Setter | `setLiquidationHandler(address _newAddress)` |
> | Gated by | `owner()` |
> | Tags | — |
> | Last changed | — |
> | Changed by | — |
> | Total changes | 4 |

> **`redemptionHandler`** 🔄 **ACTIVE** (5 changes)

> > ⚠️ This parameter has been changed **5 times** — monitor for unexpected modifications.

> | Field | Value |
> |---|---|
> | Current Value | `0x5eeB063d0abefBBc78F576E28d762a16b637A025` |
> | Setter | `setRedemptionHandler(address _newAddress)` |
> | Gated by | `owner()` |
> | Tags | — |
> | Last changed | — |
> | Changed by | — |
> | Total changes | 5 🔄 |

> **`rewardHandler`**

> | Field | Value |
> |---|---|
> | Current Value | `0x74747408065d6A85DFf07D23F22C921Ce7D0b4B1` |
> | Setter | `setRewardHandler(address _newAddress)` |
> | Gated by | `owner()` |
> | Tags | — |
> | Last changed | — |
> | Changed by | — |
> | Total changes | 2 |

> **`staker`**

> | Field | Value |
> |---|---|
> | Current Value | `0x22222222E9fE38F6f1FC8C61b25228adB4D8B953` |
> | Setter | `setStaker(address _newAddress)` |
> | Gated by | `owner()` |
> | Tags | — |
> | Last changed | — |
> | Changed by | — |
> | Total changes | 1 |

> **`treasury`**

> | Field | Value |
> |---|---|
> | Current Value | `0x4444444455bF42de586A88426E5412971eA48324` |
> | Setter | `setTreasury(address _newAddress)` |
> | Gated by | `owner()` |
> | Tags | `CONFIG` |
> | Last changed | — |
> | Changed by | — |
> | Total changes | 2 |

> **`vestManager`**

> | Field | Value |
> |---|---|
> | Current Value | `0x6666666677B06CB55EbF802BB12f8876360f919c` |
> | Setter | `setVestManager(address _newAddress)` |
> | Gated by | `owner()` |
> | Tags | — |
> | Last changed | — |
> | Changed by | — |
> | Total changes | 1 |

> #### 💰 Supply Actions

> _Mint / redeem / burn call tracking — last 5 calls per function, total counts preserved._

> **`addPair`** *(per-asset)* 🔄 **ACTIVE** (22 changes)

> > ⚠️ **Over-counted history** — the 5 retained history rows resolve to only 4 distinct transaction(s), so some rows are duplicate records of the same call. Treat the change count as an upper bound.

> > ⚠️ This parameter has been changed **22 times** — monitor for unexpected modifications.

> | Field | Value |
> |---|---|
> | Setter | `addPair(address _pairAddress)` |
> | Gated by | `owner()` |
> | Tags | `SUPPLY` |
> | Last called | 2026-08-10 |
> | Called by | `0xe5Bc...419f` |
> | Total calls | 22 🔄 |

> **Recent changes (showing last 5 of 22):**

> | # | Asset | Value | Set By | Date |
> |---|---|---|---|---|
> | 1 | Resupply Pair (CurveLendV2: crvUSD/syrupUSDC) - 1 | `—` | `0xe5Bc...419f` | 2026-08-10 |
> | 2 | Resupply Pair (CurveLendV2: crvUSD/sfrxUSD) - 1 | `—` | `0xe5Bc...419f` | 2026-07-31 |
> | 3 | Resupply Pair (CurveLendV2: crvUSD/sDOLA) - 1 | `—` | `0xe5Bc...419f` | 2026-07-31 |
> | 4 | Resupply Pair (CurveLend: crvUSD/sreUSD) - 1 | `—` | `0x005e...3235` | 2026-01-08 |
> | 5 | Resupply Pair (CurveLend: crvUSD/fxSAVE) - 1 | `—` | `0x5C46...aF80` | 2025-09-09 |

---
<a id="c-0x11111111063874ce8dc6232cb5c1c849359476e6"></a>
## > Voter `0x11111111063874cE8dC6232cb5C1C849359476E6`

> *3 roles · 2 members · 9 functions*

> > 💰 **Inherited supply authority** — holds `voter()` on **Core**, upstream of `owner()` on **Stablecoin**. Access controls on this contract gate root token supply.

> 🔒 **Immutable References:** `core()` → Core

### > 🟠 `owner()`

> **Privileged write functions:**
> - `cancelProposal(uint256 id)` — Cancels a pending proposal Can cancel any time prior to execution
> - `setMinCreateProposalPct(uint256 pct)` — Set the minimum % of the total weight required to create a new proposal /
> - `setQuorumPct(uint256 pct)` — Set the required % of the total weight that must vote for a proposal in order to become executable
> - `setMinTimeBetweenProposals(uint256 _cooldown)` — Set the cooldown period between proposals for a given account /
> - `setExecutionDelay(uint256 _delay)` — Set the delay between proposal passage and its eligibility for execution /
> - `setVotingPeriod(uint256 _period)` — Set the voting period for a proposal /
> - `updateProposalDescription(uint256 id, string calldata description)` — Overwrite the description text for an existing proposal /

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xc07e000044F95655c11fda4cD37F70A94d7e0a7d` | [↳ Core](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `staker()`

> **Privileged write functions:**
> - `voteForProposal(address account, uint256 id)` — Vote fully in favor of a proposal Each account can vote once per proposal. Uses full weight.
> - `voteForProposal(address account, uint256 id, uint256 pctYes, uint256 pctNo)` — Vote fully in favor of a proposal Each account can vote once per proposal. Uses full weight.

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x22222222E9fE38F6f1FC8C61b25228adB4D8B953` | [↳ GovStaker](#c-0x22222222e9fe38f6f1fc8c61b25228adb4d8b953) | 🟠 HIGH | — | Storage only |  |

> #### 🔧 Permissioned Parameters

> **`executionDelay`**

> | Field | Value |
> |---|---|
> | Current Value | `86400` |
> | Setter | `setExecutionDelay(uint256 _delay)` |
> | Gated by | `owner()` |
> | Tags | — |
> | Last changed | 2025-07-02 |
> | Changed by | `0x051C...b795` |
> | Total changes | 1 |

> **Recent changes:**

> | # | Value | Set By | Date |
> |---|---|---|---|
> | 1 | `86400` | `0x051C...b795` | 2025-07-02 |

> **`MAX_DESCRIPTION_BYTES`** 🔒 **IMMUTABLE**

> > 🔒 **Immutable** — declared as a constant in the contract source; cannot be changed without a contract upgrade. Bounds the reachable extreme of any setter that writes a related storage variable.

> | Field | Value |
> |---|---|
> | Current Value | `384` |
> | Mutability | 🔒 immutable (constant) |
> | Tags | `IMMUTABLE` |

> **`MAX_PCT`** 🔒 **IMMUTABLE**

> > 🔒 **Immutable** — declared as a constant in the contract source; cannot be changed without a contract upgrade. Bounds the reachable extreme of any setter that writes a related storage variable.

> | Field | Value |
> |---|---|
> | Current Value | `10000` |
> | Mutability | 🔒 immutable (constant) |
> | Tags | `IMMUTABLE` |

> **`minCreateProposalPct`** 🔴 **SILENT** *(no event)*

> > 🔴 **Silent setter** — no change event emitted. History reconstructed from calldata (txlist, Safe, Timelock, Governor); pre-governance eras may be missing.

> | Field | Value |
> |---|---|
> | Current Value | `100` |
> | Setter | `setMinCreateProposalPct(uint256 pct)` |
> | Gated by | `owner()` |
> | Tags | — |
> | Last changed | 2025-06-28 |
> | Changed by | `constructor` |
> | Total changes | 1 |

> **Recent changes:**

> | # | Value | Set By | Date |
> |---|---|---|---|
> | 1 | `61896236779126284965750866438594089518658255770694867421365981290634619751247` | `constructor` | 2025-06-28 |

> **`minTimeBetweenProposals`** 🔧 **INIT-ONLY** *(set in code/init; setter unused)*

> > This parameter has never been changed since deployment.

> | Field | Value |
> |---|---|
> | Current Value | `86400` |
> | Setter | `setMinTimeBetweenProposals(uint256 _cooldown)` |
> | Gated by | `owner()` |
> | Tags | — |
> | Last changed | — |
> | Changed by | — |
> | Total changes | 0 ❄️ |

> **`quorumPct`**

> | Field | Value |
> |---|---|
> | Current Value | `3000` |
> | Setter | `setQuorumPct(uint256 pct)` |
> | Gated by | `owner()` |
> | Tags | — |
> | Last changed | 2025-06-28 |
> | Changed by | `constructor` |
> | Total changes | 1 |

> **Recent changes:**

> | # | Value | Set By | Date |
> |---|---|---|---|
> | 1 | `96961266192945565010698373900932964423976538600725759584451118525232960465846` | `constructor` | 2025-06-28 |

> **`votingPeriod`**

> | Field | Value |
> |---|---|
> | Current Value | `604800` |
> | Setter | `setVotingPeriod(uint256 _period)` |
> | Gated by | `owner()` |
> | Tags | — |
> | Last changed | 2025-07-02 |
> | Changed by | `0x051C...b795` |
> | Total changes | 1 |

> **Recent changes:**

> | # | Value | Set By | Date |
> |---|---|---|---|
> | 1 | `604800` | `0x051C...b795` | 2025-07-02 |

---
<a id="c-0x03e1538d33778c3711a075af99fc75fcb31ed341"></a>
## > VeCrvOperator `0x03E1538D33778C3711A075AF99FC75FCb31Ed341`

> *12 roles · 11 members · 9 functions*

> > 💰 **Inherited supply authority** — holds `Core operator grant (1 grant(s): 0x1cff79cd)` on **Core**, upstream of `owner()` on **Stablecoin**. Access controls on this contract gate root token supply.

> 🔒 **Immutable References:** `SCRVUSD()` → scrvUSD (Yearn V3 Vault), `PRISMA_VOTER()` → CurveProxy, `YEARN_VOTER()` → CurveYCRVVoter, `BOOST_DELEGATION()` → veBoost (Boost Delegation V3), `FEE_DISTRIBUTOR()` → Curve Fee Distribution, `VE()` → veCRV, `core()` → Core, `CRVUSD()` → crvUSD (crvUSD Stablecoin), `CONVEX_VOTER()` → CurveVoterProxy

### > 🟠 `owner()`

> **Privileged write functions:**
> - `setManager(address _manager)` — Set the manager address allowed to perform actions.
> - `claimFees()` — Claim Prisma fees and forward to the receiver without wrapping.
> - `claimFees(bool wrap, address recipient)` — Claim Prisma fees and forward to the receiver without wrapping.
> - `delegateBoost()` — Delegate available Prisma boost between Convex and Yearn.
> - `extendLock()` — Max lock the Prisma voter
> - `setBoostShare(uint256 _newConvexShare)` — Set the share of boost delegated to Convex (1e18 = 100%).
> - `setReceiver(address _receiver)` — Set the receiver for wrapped fee distributions.
> - `voteInCurveDao(address aragon, uint256 id, bool support)` — Vote in the Curve DAO on a proposal.
> - `voteForGaugeWeights(IPrismaVoterProxy.GaugeWeightVote[] calldata votes)` — Vote for gauge weights.

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xc07e000044F95655c11fda4cD37F70A94d7e0a7d` | [↳ Core](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) | 🟠 HIGH | — | Storage only |  |

### > 🟢 `manager()`

> **Privileged write functions:**
> - `claimFees()` — Claim Prisma fees and forward to the receiver without wrapping.
> - `claimFees(bool wrap, address recipient)` — Claim Prisma fees and forward to the receiver without wrapping.
> - `delegateBoost()` — Delegate available Prisma boost between Convex and Yearn.
> - `extendLock()` — Max lock the Prisma voter
> - `setBoostShare(uint256 _newConvexShare)` — Set the share of boost delegated to Convex (1e18 = 100%).
> - `setReceiver(address _receiver)` — Set the receiver for wrapped fee distributions.
> - `voteInCurveDao(address aragon, uint256 id, bool support)` — Vote in the Curve DAO on a proposal.
> - `voteForGaugeWeights(IPrismaVoterProxy.GaugeWeightVote[] calldata votes)` — Vote for gauge weights.

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xFE11a5009f2121622271e7dd0FD470264e076af6` | [↳ Gnosis Safe 3/5](#c-0xfe11a5009f2121622271e7dd0fd470264e076af6) | 🟢 LOW | — | Storage+Events | 3/5 signers |

> **Signers of `Gnosis Safe 3/5` (0xFE11...6af6):**

> | Signer | Type | Owner Since | Notes |
> |---|---|---|---|
> | `0x4D1b56274C01481C0312fCa332016d83512BEEe3` | EOA | 2026-01-04 | EOA |
> | `0xBd0a74e51729a4D0B92742e67183C4cBc97bCA92` | EOA | 2026-04-20 | EOA |
> | `0x1101c94c6001e4074Ad4dBAd5Ad08117979cA9D4` | EOA | — | EOA |
> | `0x1B1D2806dE441eaaAc7f6677bd15DFa937A5b97c` | EOA | 2026-05-24 | EOA |
> | `0xAAc0aa431c237C2C0B5f041c8e59B3f1a43aC78F` | EOA ⚠️ Hot wallet (3,092 txs) | — | EOA |

> **Quorum history:**
>   - 2025-03-17: ⚪ unchanged 3 → 3

### > 🟠 `receiver()` · 📋 operational


> **Members (1):**

> | Address | Name / Type | Granted | Source | Details |
> |---|---|---|---|---|
> | `0x4444444455bF42de586A88426E5412971eA48324` | Treasury | — | Storage only |  |

> #### 🔧 Permissioned Parameters

> **`manager`**

> | Field | Value |
> |---|---|
> | Current Value | `0xFE11a5009f2121622271e7dd0FD470264e076af6` |
> | Setter | `setManager(address _manager)` |
> | Gated by | `owner()` |
> | Tags | — |
> | Last changed | 2026-02-13 |
> | Changed by | `0xFE11...6af6` (Gnosis Safe 3/5) |
> | Total changes | 1 |

> **Recent changes:**

> | # | Value | Set By | Date |
> |---|---|---|---|
> | 1 | `0xFE11a5009f2121622271e7dd0FD470264e076af6` | `0xFE11...6af6` (Gnosis Safe 3/5) | 2026-02-13 |

> **`receiver`** 🔧 **INIT-ONLY** *(set in code/init; setter unused)*

> > This parameter has never been changed since deployment.

> | Field | Value |
> |---|---|
> | Current Value | `0x4444444455bF42de586A88426E5412971eA48324` |
> | Setter | `setReceiver(address _receiver)` |
> | Gated by | `manager(), owner()` |
> | Tags | — |
> | Last changed | — |
> | Changed by | — |
> | Total changes | 0 ❄️ |

---
<a id="c-0x09500002956877b910acec25c4b4dd57950e1d27"></a>
## > PairAdder `0x09500002956877b910ACEc25C4b4dd57950e1D27`

> *3 roles · 2 members · 1 function*

> > 💰 **Inherited supply authority** — holds `Core operator grant (1 grant(s): 0xc2b7bbb6)` on **Core**, upstream of `owner()` on **Stablecoin**. Access controls on this contract gate root token supply.

> 🔒 **Immutable References:** `core()` → Core, `registry()` → ResupplyRegistry

### > 🟠 `owner()`

> **Privileged write functions:**  
> **Capabilities:** 💰 **SUPPLY**
> - `addPair(address _pair)` `[SUPPLY]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xc07e000044F95655c11fda4cD37F70A94d7e0a7d` | [↳ Core](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) | 🟠 HIGH | — | Storage only |  |

> #### 💰 Supply Actions

> _Mint / redeem / burn call tracking — last 5 calls per function, total counts preserved._

> **`addPair`** *(per-asset)* ❄️ **DORMANT** 🔴 **SILENT** *(no event)*

> > 🔴 **Silent setter** — no change event emitted. History reconstructed from calldata (txlist, Safe, Timelock, Governor); pre-governance eras may be missing.

> > This parameter has never been changed since deployment.

> | Field | Value |
> |---|---|
> | Setter | `addPair(address _pair)` |
> | Gated by | `owner()` |
> | Tags | `SUPPLY` |
> | Last called | — |
> | Called by | — |
> | Total calls | 0 ❄️ |

---
<a id="c-0x0950000465476f4470e74aed93e7dd414012bb7d"></a>
## > BorrowLimitController `0x0950000465476F4470e74AeD93E7dd414012BB7D`

> *2 roles · 1 member · 2 functions*

> > 💰 **Inherited supply authority** — holds `Core operator grant (1 grant(s): 0xe7a33174)` on **Core**, upstream of `owner()` on **Stablecoin**. Access controls on this contract gate root token supply.

> 🔒 **Immutable References:** `core()` → Core

### > 🟠 `owner()`

> **Privileged write functions:**
> - `cancelRamp(address _pair)`
> - `setPairBorrowLimitRamp(address _pair, uint256 _newBorrowLimit, uint256 _endTime)`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xc07e000044F95655c11fda4cD37F70A94d7e0a7d` | [↳ Core](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) | 🟠 HIGH | — | Storage only |  |

> #### 🔧 Permissioned Parameters

> **`previewNewBorrowLimit`** *(per-asset)* ❄️ **DORMANT** 🔴 **SILENT** *(no event)*

> > 🔴 **Silent setter** — no change event emitted. History reconstructed from calldata (txlist, Safe, Timelock, Governor); pre-governance eras may be missing.

> > This parameter has never been changed since deployment.

> | Field | Value |
> |---|---|
> | Setter | `setPairBorrowLimitRamp(address _pair, uint256 _newBorrowLimit, uint256 _endTime)` |
> | Gated by | `owner()` |
> | Tags | — |
> | Last changed | — |
> | Changed by | — |
> | Total changes | 0 ❄️ |

---
<a id="c-0x4cf97a55d58aad14c493a46c8151a0bfffb10403"></a>
## > TreasuryManagerUpgradeable `0x4CF97a55d58Aad14C493A46C8151a0BFffb10403`

> *7 roles · 4 members · 16 functions*

> > ⚠️ **Upgradeable** (UUPS) — impl: `0x249f28538e01AF803f3803B837344A4F411f6Db1`

> **Proxy History (1 event):**

> | # | Date | Event | Address | Key Changes | Tx |
> |---|---|---|---|---|---|
> | 1 | 2025-08-08 | Upgrade | `0x249f...6Db1` | Initial deployment | [0x237328831813a728efa77e5b633e93eef71c1e291926f80f74d4c6c0bb334f24](https://etherscan.io/tx/0x237328831813a728efa77e5b633e93eef71c1e291926f80f74d4c6c0bb334f24) |

> > 💰 **Inherited supply authority** — holds `Core operator grant (9 grant(s): 0x10a76fb1, 0x175fadbe, 0x1cff79cd, 0x2961320c …)` on **Core**, upstream of `owner()` on **Stablecoin**. Access controls on this contract gate root token supply.

> 🔒 **Immutable References:** `treasury()` → Treasury, `prismaFeeReceiver()` → FeeReceiver, `core()` → Core

### > 🔴 `upgradeability (UUPS)`

> > ⚠️ **CRITICAL** — Upgradeability allows arbitrary code replacement. Must be behind both a Multisig AND a Timelock.

> **Privileged write functions:**  
> **Capabilities:** ⬆️ **UPGRADE**
> - `upgradeTo(address)` — Upgrade proxy implementation to a new address `[UPGRADE]`
> - `upgradeToAndCall(address,bytes)` — Upgrade proxy implementation and call an initializer `[UPGRADE]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xc07e000044F95655c11fda4cD37F70A94d7e0a7d` | [↳ Core](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `owner()`

> **Privileged write functions:**
> - `setManager(address _manager)` — Sets the manager address that can execute treasury operations /

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xc07e000044F95655c11fda4cD37F70A94d7e0a7d` | [↳ Core](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `CORE()`

> **Privileged write functions:**
> - `setManager(address _manager)` — Sets the manager address that can execute treasury operations /

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xc07e000044F95655c11fda4cD37F70A94d7e0a7d` | [↳ Core](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) | 🟠 HIGH | — | Storage only |  |

### > 🟢 `manager()`

> **Privileged write functions:**
> - `retrieveToken(address _token, address _to)`
> - `retrieveTokenExact(address _token, address _to, uint256 _amount)`
> - `retrieveETH(address _to)`
> - `retrieveETHExact(address _to, uint256 _amount)`
> - `setTokenApproval(address _token, address _spender, uint256 _amount)`
> - `execute(address _target, bytes calldata _data)` — Execute an arbitrary call to the treasury Use `safeExecute` instead of this function if you need to ensure the call succeeds
> - `safeExecute(address _target, bytes calldata _data)` — Safe execute an arbitrary call to the treasury `safeExecute` enforces that the call must result in a success
> - `transferTokenFromPrismaFeeReceiver(address token, address to, uint256 amount)`
> - `approveTokenFromPrismaFeeReceiver(address token, address spender, uint256 amount)`
> - `claimLpIncentives()`
> - `claimLpIncentivesTo(address _to)`
> - `recoverERC20(IERC20 token)`
> - `setLpIncentivesReceiver(address _lpIncentivesReceiver)`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xFE11a5009f2121622271e7dd0FD470264e076af6` | [↳ Gnosis Safe 3/5](#c-0xfe11a5009f2121622271e7dd0fd470264e076af6) | 🟢 LOW | — | Storage+Events | 3/5 signers |

> **Signers of `Gnosis Safe 3/5` (0xFE11...6af6):**

> | Signer | Type | Owner Since | Notes |
> |---|---|---|---|
> | `0x4D1b56274C01481C0312fCa332016d83512BEEe3` | EOA | 2026-01-04 | EOA |
> | `0xBd0a74e51729a4D0B92742e67183C4cBc97bCA92` | EOA | 2026-04-20 | EOA |
> | `0x1101c94c6001e4074Ad4dBAd5Ad08117979cA9D4` | EOA | — | EOA |
> | `0x1B1D2806dE441eaaAc7f6677bd15DFa937A5b97c` | EOA | 2026-05-24 | EOA |
> | `0xAAc0aa431c237C2C0B5f041c8e59B3f1a43aC78F` | EOA ⚠️ Hot wallet (3,092 txs) | — | EOA |

> **Quorum history:**
>   - 2025-03-17: ⚪ unchanged 3 → 3

> #### 🔧 Permissioned Parameters

> **`lpIncentivesReceiver`** ❄️ **DORMANT** 🔴 **SILENT** *(no event)*

> > 🔴 **Silent setter** — no change event emitted. History reconstructed from calldata (txlist, Safe, Timelock, Governor); pre-governance eras may be missing.

> > This parameter has never been changed since deployment.

> | Field | Value |
> |---|---|
> | Current Value | `0x0000000000000000000000000000000000000000` |
> | Setter | `setLpIncentivesReceiver(address _lpIncentivesReceiver)` |
> | Gated by | `manager()` |
> | Tags | — |
> | Last changed | — |
> | Changed by | — |
> | Total changes | 0 ❄️ |

> **`manager`**

> | Field | Value |
> |---|---|
> | Current Value | `0xFE11a5009f2121622271e7dd0FD470264e076af6` |
> | Setter | `setManager(address _manager)` |
> | Gated by | `CORE(), owner()` |
> | Tags | — |
> | Last changed | 2025-08-08 |
> | Changed by | `0xFE11...6af6` (Gnosis Safe 3/5) |
> | Total changes | 1 |

> **Recent changes:**

> | # | Value | Set By | Date |
> |---|---|---|---|
> | 1 | `0xFE11a5009f2121622271e7dd0FD470264e076af6` | `0xFE11...6af6` (Gnosis Safe 3/5) | 2025-08-08 |

---
<a id="c-0x82ba27ee62fc490f81fefce5ac9c2f238f8b5543"></a>
## > UpgradeOperator `0x82ba27ee62Fc490f81feFCE5AC9C2f238F8b5543`

> *3 roles · 2 members · 2 functions*

> > 💰 **Inherited supply authority** — holds `Core operator grant (2 grant(s): upgradeToAndCall)` on **Core**, upstream of `owner()` on **Stablecoin**. Access controls on this contract gate root token supply.

> 🔒 **Immutable References:** `core()` → Core

### > 🟢 `manager()`

> **Privileged write functions:**  
> **Capabilities:** ⬆️ **UPGRADE**
> - `upgradeToAndCall(address target, address newImplementation, bytes calldata data)` `[UPGRADE]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xFE11a5009f2121622271e7dd0FD470264e076af6` | [↳ Gnosis Safe 3/5](#c-0xfe11a5009f2121622271e7dd0fd470264e076af6) | 🟢 LOW | — | Storage+Events | 3/5 signers |

> **Signers of `Gnosis Safe 3/5` (0xFE11...6af6):**

> | Signer | Type | Owner Since | Notes |
> |---|---|---|---|
> | `0x4D1b56274C01481C0312fCa332016d83512BEEe3` | EOA | 2026-01-04 | EOA |
> | `0xBd0a74e51729a4D0B92742e67183C4cBc97bCA92` | EOA | 2026-04-20 | EOA |
> | `0x1101c94c6001e4074Ad4dBAd5Ad08117979cA9D4` | EOA | — | EOA |
> | `0x1B1D2806dE441eaaAc7f6677bd15DFa937A5b97c` | EOA | 2026-05-24 | EOA |
> | `0xAAc0aa431c237C2C0B5f041c8e59B3f1a43aC78F` | EOA ⚠️ Hot wallet (3,092 txs) | — | EOA |

> **Quorum history:**
>   - 2025-03-17: ⚪ unchanged 3 → 3

### > 🟠 `owner()`

> **Privileged write functions:**  
> **Capabilities:** ⬆️ **UPGRADE**
> - `setManager(address _manager)`
> - `upgradeToAndCall(address target, address newImplementation, bytes calldata data)` `[UPGRADE]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xc07e000044F95655c11fda4cD37F70A94d7e0a7d` | [↳ Core](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) | 🟠 HIGH | — | Storage only |  |

> #### 🔧 Permissioned Parameters

> **`manager`**

> | Field | Value |
> |---|---|
> | Current Value | `0xFE11a5009f2121622271e7dd0FD470264e076af6` |
> | Setter | `setManager(address _manager)` |
> | Gated by | `owner()` |
> | Tags | — |
> | Last changed | 2026-02-10 |
> | Changed by | `0xFE11...6af6` (Gnosis Safe 3/5) |
> | Total changes | 1 |

> **Recent changes:**

> | # | Value | Set By | Date |
> |---|---|---|---|
> | 1 | `0xFE11a5009f2121622271e7dd0FD470264e076af6` | `0xFE11...6af6` (Gnosis Safe 3/5) | 2026-02-10 |

---
<a id="c-0xa4745e0b1f40ab3dcfd98f381835de591a8974e3"></a>
## > GuardianUpgradeable `0xA4745e0B1F40ab3DCFD98F381835De591a8974E3`

> *6 roles · 3 members · 15 functions*

> > ⚠️ **Upgradeable** (UUPS) — impl: `0x06DA86F4825f6aC4E8E40aF1DbfCBbE1035D5a64`

> **Proxy History (3 events):**

> | # | Date | Event | Address | Key Changes | Tx |
> |---|---|---|---|---|---|
> | 1 | 2025-08-13 | Upgrade | `0xBd93...3704` | Initial deployment | [0xf0b64dfcad0c4672d76455efffc7fdf3070baab6a31013f2886f6c84b8147bac](https://etherscan.io/tx/0xf0b64dfcad0c4672d76455efffc7fdf3070baab6a31013f2886f6c84b8147bac) |
> | 2 | 2026-03-16 | Upgrade | `0x74C8...F066` | +1 fn; added `updateRedemptionGuardSettings(bool,uint256)`; 📝 src +55/-31 | [0xa08df52eb83929dcd072e4bd69aa38c0618afb8ee1225413540bffffb9908dfe](https://etherscan.io/tx/0xa08df52eb83929dcd072e4bd69aa38c0618afb8ee1225413540bffffb9908dfe) |
> | 3 | 2026-12-04 | Upgrade | `0x06DA...5a64` | +1 fn; added `revokeSwapperApprovals(string)`; -1 fn; removed `revokeSwapperApprovals()`; 📝 src +1684/-1671 | [0xd4a95bd4205a21d1b3ff17f719a95572bde8e38b78c6fb455eded152c6240b24](https://etherscan.io/tx/0xd4a95bd4205a21d1b3ff17f719a95572bde8e38b78c6fb455eded152c6240b24) |

> <details>
> <summary>📝 Source diff — upgrade #2 (<code>0xBd93...3704</code> → <code>0x74C8...F066</code>): +55/-31 lines</summary>

> ```diff
--- old_impl
+++ new_impl
@@ -5,13 +5,13 @@
 import { IResupplyPair } from "src/interfaces/IResupplyPair.sol";
 import { IResupplyRegistry } from "src/interfaces/IResupplyRegistry.sol";
 import { IVoter } from "src/interfaces/IVoter.sol";
-import { CoreOwnable } from "src/dependencies/CoreOwnable.sol";
 import { IERC20 } from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
 import { SafeERC20 } from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
 import { BaseUpgradeableOperator } from "src/dao/operators/BaseUpgradeableOperator.sol";
 import { ISwapperOdos } from "src/interfaces/ISwapperOdos.sol";
 import { IInsurancePool } from "src/interfaces/IInsurancePool.sol";
 import { IBorrowLimitController } from "src/interfaces/IBorrowLimitController.sol";
+import { IRedemptionHandler } from "src/interfaces/IRedemptionHandler.sol";
 
 contract GuardianUpgradeable is BaseUpgradeableOperator {
     using SafeERC20 for IERC20;
@@ -29,6 +29,7 @@
         bool revokeSwapperApprovals;
         bool pauseIPWithdrawals;
         bool cancelRamp;
+        bool updateRedemptionGuardSettings;
     }
 
     event GuardianSet(address indexed newGuardian);
@@ -127,6 +128,14 @@
         );
     }
 
+    function updateRedemptionGuardSettings(bool guardEnabled, uint256 priceThreshold) external onlyGuardian {
+        address handler = _getRedemptionHandler();
+        core.execute(
+            handler,
+            abi.encodeWithSelector(IRedemptionHandler.updateGuardSettings.selector, guardEnabled, priceThreshold)
+        );
+    }
+
     function recoverERC20(IERC20 token) external onlyGuardian {
         token.safeTransfer(guardian, token.balanceOf(address(this)));
     }
@@ -147,6 +156,7 @@
         address swapper = registry.getAddress("SWAPPER_ODOS");
         address insurancePool = registry.getAddress("INSURANCE_POOL");
         address voter = _getVoter();
+        address redemptionHandler = _getRedemptionHandler();
         permissions.pauseAllPairs = hasPermission(address(0), IResupplyPair.pause.selector);
         permissions.cancelProposal = hasPermission(voter, IVoter.cancelProposal.selector);
         permissions.updateProposalDescription = hasPermission(voter, IVoter.updateProposalDescription.selector);
@@ -154,6 +164,8 @@
         permissions.revokeSwapperApprovals = hasPermission(swapper, ISwapperOdos.revokeApprovals.selector);
         permissions.pauseIPWithdrawals = hasPermission(insurancePool, IInsurancePool.setWithdrawTimers.selector);
         permissions.cancelRamp = hasPermission(address(0), IBorrowLimitController.cancelRamp.selector);
+        permissions.updateRedemptionGuardSettings =
+            hasPermission(redemptionHandler, IRedemptionHandler.updateGuardSettings.selector);
         return permissions;
     }
 
@@ -167,7 +179,13 @@
     function _getVoter() internal view returns (address) {
         return registry.getAddress("VOTER");
     }
-}
+
+    function _getRedemptionHandler() internal view returns (address) {
+        return registry.getAddress("REDEMPTION_HANDLER");
+    }
+
+}
+
 
 // SPDX-License-Identifier: MIT
 pragma solidity 0.8.28;
@@ -519,34 +537,6 @@
 }
 
 // SPDX-License-Identifier: MIT
-pragma solidity 0.8.28;
-
-import {ICore} from "../interfaces/ICore.sol";
-
-/**
-    @title Core Ownable
-    @author Prisma Finance (with edits by Resupply Finance)
-    @notice Contracts inheriting `CoreOwnable` have the same owner as `Core`.
-            The ownership cannot be independently modified or renounced.
- */
-contract CoreOwnable {
-    ICore public immutable core;
-
-    constructor(address _core) {
-        core = ICore(_core);
-    }
-
-    modifier onlyOwner() {
-        require(msg.sender == address(core), "!core");
-        _;
-    }
-
-    function owner() public view returns (address) {
-        return address(core);
-    }
-}
-
-// SPDX-License-Identifier: MIT
 // OpenZeppelin Contracts (last updated v5.4.0) (token/ERC20/IERC20.sol)
 
 pragma solidity >=0.4.16;
@@ -928,12 +918,13 @@
         _;
     }
 
-    function owner() external view returns (address) {
+    function owner() public view returns (address) {
         return CORE;
     }
 
     function _authorizeUpgrade(address newImplementation) internal virtual override onlyOwner {}
 }
+
 
 // SPDX-License-Identifier: MIT
 pragma solidity 0.8.28;
@@ -1064,6 +1055,39 @@
 
     // View function for public state variable
     function pairLimits(address _pair) external view returns (PairBorrowLimit memory);
+}
+
+
+// SPDX-License-Identifier: MIT
+pragma solidity 0.8.28;
+
+interface IRedemptionHandler {
+    function baseRedemptionFee() external view returns(uint256);
+    function ratingData(address _pair) external view returns(uint64 _timestamp, uint192 _usage);
+    function totalWeight() external view returns(uint256);
+    function getRedemptionFeePct(address _pair, uint256 _amount) external view returns(uint256);
+    function redeemFromPair (
+        address _pair,
+        uint256 _amount,
+        uint256 _maxFeePct,
+        address _receiver,
+        bool _redeemToUnderlying
+    ) external returns(uint256);
+    function underlyingOracle() external view returns(address);
+
+    function previewRedeem(address _pair, uint256 _amount) external view returns(uint256 _returnedUnderlying, uint256 _returnedCollateral, uint256 _fee);
+    function getMaxRedeemableDebt(address _pair) external view returns (uint256);
+
+    function setWeightLimit(uint256 _weightLimit) external;
+    function setUnderlyingOracle(address _oracle) external;
+    function setOverusageInfo(uint256 _rate, uint256 _start, uint256 _end) external;
+    function setDiscountInfo(uint256 _rate, uint256 _maxUsage, uint256 _maxDiscount) external;
+    function setBaseRedemptionFee(uint256 _fee) external;
+    function updateGuardSettings(bool _guardEnabled, uint256 _permissionlessPriceThreshold) external;
+    function overWeight() external view returns(uint256);
+    function overusageStart() external view returns(uint256);
+    function overusageMax() external view returns(uint256);
+    function overusageRate() external view returns(uint256);
 }
 
 
> ```

> </details>

> <details>
> <summary>📝 Source diff — upgrade #3 (<code>0x74C8...F066</code> → <code>0x06DA...5a64</code>): +1684/-1671 lines (truncated)</summary>

> ```diff
--- old_impl
+++ new_impl
@@ -1,3 +1,1495 @@
+// SPDX-License-Identifier: MIT
+// OpenZeppelin Contracts (last updated v5.3.0) (proxy/utils/Initializable.sol)
+
+pragma solidity ^0.8.20;
+
+/**
+ * @dev This is a base contract to aid in writing upgradeable contracts, or any kind of contract that will be deployed
+ * behind a proxy. Since proxied contracts do not make use of a constructor, it's common to move constructor logic to an
+ * external initializer function, usually called `initialize`. It then becomes necessary to protect this initializer
+ * function so it can only be called once. The {initializer} modifier provided by this contract will have this effect.
+ *
+ * The initialization functions use a version number. Once a version number is used, it is consumed and cannot be
+ * reused. This mechanism prevents re-execution of each "step" but allows the creation of new initialization steps in
+ * case an upgrade adds a module that needs to be initialized.
+ *
+ * For example:
+ *
+ * [.hljs-theme-light.nopadding]
+ * ```solidity
+ * contract MyToken is ERC20Upgradeable {
+ *     function initialize() initializer public {
+ *         __ERC20_init("MyToken", "MTK");
+ *     }
+ * }
+ *
+ * contract MyTokenV2 is MyToken, ERC20PermitUpgradeable {
+ *     function initializeV2() reinitializer(2) public {
+ *         __ERC20Permit_init("MyToken");
+ *     }
+ * }
+ * ```
+ *
+ * TIP: To avoid leaving the proxy in an uninitialized state, the initializer function should be called as early as
+ * possible by providing the encoded function call as the `_data` argument to {ERC1967Proxy-constructor}.
+ *
+ * CAUTION: When used with inheritance, manual care must be taken to not invoke a parent initializer twice, or to ensure
+ * that all initializers are idempotent. This is not verified automatically as constructors are by Solidity.
+ *
+ * [CAUTION]
+ * ====
+ * Avoid leaving a contract uninitialized.
+ *
+ * An uninitialized contract can be taken over by an attacker. This applies to both a proxy and its implementation
+ * contract, which may impact the proxy. To prevent the implementation contract from being used, you should invoke
+ * the {_disableInitializers} function in the constructor to automatically lock it when it is deployed:
+ *
+ * [.hljs-theme-light.nopadding]
+ * ```
+ * /// @custom:oz-upgrades-unsafe-allow constructor
+ * constructor() {
+ *     _disableInitializers();
+ * }
+ * ```
+ * ====
+ */
+abstract contract Initializable {
+    /**
+     * @dev Storage of the initializable contract.
+     *
+     * It's implemented on a custom ERC-7201 namespace to reduce the risk of storage collisions
+     * when using with upgradeable contracts.
+     *
+     * @custom:storage-location erc7201:openzeppelin.storage.Initializable
+     */
+    struct InitializableStorage {
+        /**
+         * @dev Indicates that the contract has been initialized.
+         */
+        uint64 _initialized;
+        /**
+         * @dev Indicates that the contract is in the process of being initialized.
+         */
+        bool _initializing;
+    }
+
+    // keccak256(abi.encode(uint256(keccak256("openzeppelin.storage.Initializable")) - 1)) & ~bytes32(uint256(0xff))
+    bytes32 private constant INITIALIZABLE_STORAGE = 0xf0c57e16840df040f15088dc2f81fe391c3923bec73e23a9662efc9c229c6a00;
+
+    /**
+     * @dev The contract is already initialized.
+     */
+    error InvalidInitialization();
+
+    /**
+     * @dev The contract is not initializing.
+     */
+    error NotInitializing();
+
+    /**
+     * @dev Triggered when the contract has been initialized or reinitialized.
+     */
+    event Initialized(uint64 version);
+
+    /**
+     * @dev A modifier that defines a protected initializer function that can be invoked at most once. In its scope,
+     * `onlyInitializing` functions can be used to initialize parent contracts.
+     *
+     * Similar to `reinitializer(1)`, except that in the context of a constructor an `initializer` may be invoked any
+     * number of times. This behavior in the constructor can be useful during testing and is not expected to be used in
+     * production.
+     *
+     * Emits an {Initialized} event.
+     */
+    modifier initializer() {
+        // solhint-disable-next-line var-name-mixedcase
+        InitializableStorage storage $ = _getInitializableStorage();
+
+        // Cache values to avoid duplicated sloads
+        bool isTopLevelCall = !$._initializing;
+        uint64 initialized = $._initialized;
+
+        // Allowed calls:
+        // - initialSetup: the contract is not in the initializing state and no previous version was
+        //                 initialized
+        // - construction: the contract is initialized at version 1 (no reinitialization) and the
+        //                 current contract is just being deployed
+        bool initialSetup = initialized == 0 && isTopLevelCall;
+        bool construction = initialized == 1 && address(this).code.length == 0;
+
+        if (!initialSetup && !construction) {
+            revert InvalidInitialization();
+        }
+        $._initialized = 1;
+        if (isTopLevelCall) {
+            $._initializing = true;
+        }
+        _;
+        if (isTopLevelCall) {
+            $._initializing = false;
+            emit Initialized(1);
+        }
+    }
+
+    /**
+     * @dev A modifier that defines a protected reinitializer function that can be invoked at most once, and only if the
+     * contract hasn't been initialized to a greater version before. In its scope, `onlyInitializing` functions can be
+     * used to initialize parent contracts.
+     *
+     * A reinitializer may be used after the original initialization step. This is essential to configure modules that
+     * are added through upgrades and that require initialization.
+     *
+     * When `version` is 1, this modifier is similar to `initializer`, except that functions marked with `reinitializer`
+     * cannot be nested. If one is invoked in the context of another, execution will revert.
+     *
+     * Note that versions can jump in increments greater than 1; this implies that if multiple reinitializers coexist in
+     * a contract, executing them in the right order is up to the developer or operator.
+     *
+     * WARNING: Setting the version to 2**64 - 1 will prevent any future reinitialization.
+     *
+     * Emits an {Initialized} event.
+     */
+    modifier reinitializer(uint64 version) {
+        // solhint-disable-next-line var-name-mixedcase
+        InitializableStorage storage $ = _getInitializableStorage();
+
+        if ($._initializing || $._initialized >= version) {
+            revert InvalidInitialization();
+        }
+        $._initialized = version;
+        $._initializing = true;
+        _;
+        $._initializing = false;
+        emit Initialized(version);
+    }
+
+    /**
+     * @dev Modifier to protect an initialization function so that it can only be invoked by functions with the
+     * {initializer} and {reinitializer} modifiers, directly or indirectly.
+     */
+    modifier onlyInitializing() {
+        _checkInitializing();
+        _;
+    }
+
+    /**
+     * @dev Reverts if the contract is not in an initializing state. See {onlyInitializing}.
+     */
+    function _checkInitializing() internal view virtual {
+        if (!_isInitializing()) {
+            revert NotInitializing();
+        }
+    }
+
+    /**
+     * @dev Locks the contract, preventing any future reinitialization. This cannot be part of an initializer call.
+     * Calling this in the constructor of a contract will prevent that contract from being initialized or reinitialized
+     * to any version. It is recommended to use this to lock implementation contracts that are designed to be called
+     * through proxies.
+     *
+     * Emits an {Initialized} event the first time it is successfully executed.
+     */
+    function _disableInitializers() internal virtual {
+        // solhint-disable-next-line var-name-mixedcase
+        InitializableStorage storage $ = _getInitializableStorage();
+
+        if ($._initializing) {
+            revert InvalidInitialization();
+        }
+        if ($._initialized != type(uint64).max) {
+            $._initialized = type(uint64).max;
+            emit Initialized(type(uint64).max);
+        }
+    }
+
+    /**
+     * @dev Returns the highest version that has been initialized. See {reinitializer}.
+     */
+    function _getInitializedVersion() internal view returns (uint64) {
+        return _getInitializableStorage()._initialized;
+    }
+
+    /**
+     * @dev Returns `true` if the contract is currently initializing. See {onlyInitializing}.
+     */
+    function _isInitializing() internal view returns (bool) {
+        return _getInitializableStorage()._initializing;
+    }
+
+    /**
+     * @dev Pointer to storage slot. Allows integrators to override it with a custom storage location.
+     *
+     * NOTE: Consider following the ERC-7201 formula to derive storage locations.
+     */
+    function _initializableStorageSlot() internal pure virtual returns (bytes32) {
+        return INITIALIZABLE_STORAGE;
+    }
+
+    /**
+     * @dev Returns a pointer to the storage namespace.
+     */
+    // solhint-disable-next-line var-name-mixedcase
+    function _getInitializableStorage() private pure returns (InitializableStorage storage $) {
+        bytes32 slot = _initializableStorageSlot();
+        assembly {
+            $.slot := slot
+        }
+    }
+}
+
+
+// SPDX-License-Identifier: MIT
+// OpenZeppelin Contracts (last updated v5.3.0) (proxy/utils/UUPSUpgradeable.sol)
+
+pragma solidity ^0.8.22;
+
+import {IERC1822Proxiable} from "@openzeppelin/contracts/interfaces/draft-IERC1822.sol";
+import {ERC1967Utils} from "@openzeppelin/contracts/proxy/ERC1967/ERC1967Utils.sol";
+import {Initializable} from "./Initializable.sol";
+
+/**
+ * @dev An upgradeability mechanism designed for UUPS proxies. The functions included here can perform an upgrade of an
+ * {ERC1967Proxy}, when this contract is set as the implementation behind such a proxy.
+ *
+ * A security mechanism ensures that an upgrade does not turn off upgradeability accidentally, although this risk is
+ * reinstated if the upgrade retains upgradeability but removes the security mechanism, e.g. by replacing
+ * `UUPSUpgradeable` with a custom implementation of upgrades.
+ *
+ * The {_authorizeUpgrade} function must be overridden to include access restriction to the upgrade mechanism.
+ */
+abstract contract UUPSUpgradeable is Initializable, IERC1822Proxiable {
+    /// @custom:oz-upgrades-unsafe-allow state-variable-immutable
+    address private immutable __self = address(this);
+
+    /**
+     * @dev The version of the upgrade interface of the contract. If this getter is missing, both `upgradeTo(address)`
+     * and `upgradeToAndCall(address,bytes)` are present, and `upgradeTo` must be used if no function should be called,
+     * while `upgradeToAndCall` will invoke the `receive` function if the second argument is the empty byte string.
+     * If the getter returns `"5.0.0"`, only `upgradeToAndCall(address,bytes)` is present, and the second argument must
+     * be the empty byte string if no function should be called, making it impossible to invoke the `receive` function
+     * during an upgrade.
+     */
+    string public constant UPGRADE_INTERFACE_VERSION = "5.0.0";
+
+    /**
+     * @dev The call is from an unauthorized context.
+     */
+    error UUPSUnauthorizedCallContext();
+
+    /**
+     * @dev The storage `slot` is unsupported as a UUID.
+     */
+    error UUPSUnsupportedProxiableUUID(bytes32 slot);
+
+    /**
+     * @dev Check that the execution is being performed through a delegatecall call and that the execution context is
+     * a proxy contract with an implementation (as defined in ERC-1967) pointing to self. This should only be the case
+     * for UUPS and transparent proxies that are using the current contract as their implementation. Execution of a
+     * function through ERC-1167 minimal proxies (clones) would not normally pass this test, but is not guaranteed to
+     * fail.
+     */
+    modifier onlyProxy() {
+        _checkProxy();
+        _;
+    }
+
+    /**
+     * @dev Check that the execution is not being performed through a delegate call. This allows a function to be
+     * callable on the implementing contract but not through proxies.
+     */
+    modifier notDelegated() {
+        _checkNotDelegated();
+        _;
+    }
+
+    function __UUPSUpgradeable_init() internal onlyInitializing {
+    }
+
+    function __UUPSUpgradeable_init_unchained() internal onlyInitializing {
+    }
+    /**
+     * @dev Implementation of the ERC-1822 {proxiableUUID} function. This returns the storage slot used by the
+     * implementation. It is used to validate the implementation's compatibility when performing an upgrade.
+     *
+     * IMPORTANT: A proxy pointing at a proxiable contract should not be considered proxiable itself, because this risks
+     * bricking a proxy that upgrades to it, by delegating to itself until out of gas. Thus it is critical that this
+     * function revert if invoked through a proxy. This is guaranteed by the `notDelegated` modifier.
+     */
+    function proxiableUUID() external view virtual notDelegated returns (bytes32) {
+        return ERC1967Utils.IMPLEMENTATION_SLOT;
+    }
+
+    /**
+     * @dev Upgrade the implementation of the proxy to `newImplementation`, and subsequently execute the function call
+     * encoded in `data`.
+     *
+     * Calls {_authorizeUpgrade}.
+     *
+     * Emits an {Upgraded} event.
+     *
+     * @custom:oz-upgrades-unsafe-allow-reachable delegatecall
+     */
+    function upgradeToAndCall(address newImplementation, bytes memory data) public payable virtual onlyProxy {
+        _authorizeUpgrade(newImplementation);
+        _upgradeToAndCallUUPS(newImplementation, data);
+    }
+
+    /**
+     * @dev Reverts if the execution is not performed via delegatecall or the execution
+     * context is not of a proxy with an ERC-1967 compliant implementation pointing to self.
+     */
+    function _checkProxy() internal view virtual {
+        if (
+            address(this) == __self || // Must be called through delegatecall
+            ERC1967Utils.getImplementation() != __self // Must be called through an active proxy
+        ) {
+            revert UUPSUnauthorizedCallContext();
+        }
+    }
+
+    /**
+     * @dev Reverts if the execution is performed via delegatecall.
+     * See {notDelegated}.
+     */
+    function _checkNotDelegated() internal view virtual {
+        if (address(this) != __self) {
+            // Must not be called through delegatecall
+            revert UUPSUnauthorizedCallContext();
+        }
+    }
+
+    /**
+     * @dev Function that should revert when `msg.sender` is not authorized to upgrade the contract. Called by
+     * {upgradeToAndCall}.
+     *
+     * Normally, this function will use an xref:access.adoc[access control] modifier such as {Ownable-onlyOwner}.
+     *
+     * ```solidity
+     * function _authorizeUpgrade(address) internal onlyOwner {}
+     * ```
+     */
+    function _authorizeUpgrade(address newImplementation) internal virtual;
+
+    /**
+     * @dev Performs an implementation upgrade with a security check for UUPS proxies, and additional setup call.
+     *
+     * As a security check, {proxiableUUID} is invoked in the new implementation, and the return value
+     * is expected to be the implementation slot in ERC-1967.
+     *
+     * Emits an {IERC1967-Upgraded} event.
+     */
+    function _upgradeToAndCallUUPS(address newImplementation, bytes memory data) private {
+        try IERC1822Proxiable(newImplementation).proxiableUUID() returns (bytes32 slot) {
+            if (slot != ERC1967Utils.IMPLEMENTATION_SLOT) {
+                revert UUPSUnsupportedProxiableUUID(slot);
+            }
+            ERC1967Utils.upgradeToAndCall(newImplementation, data);
+        } catch {
+            // The implementation is not UUPS
+            revert ERC1967Utils.ERC1967InvalidImplementation(newImplementation);
+        }
+    }
+}
+
+
+// SPDX-License-Identifier: MIT
+// OpenZeppelin Contracts (last updated v5.4.0) (interfaces/IERC1363.sol)
+
+pragma solidity >=0.6.2;
+
+import {IERC20} from "./IERC20.sol";
+import {IERC165} from "./IERC165.sol";
+
+/**
+ * @title IERC1363
+ * @dev Interface of the ERC-1363 standard as defined in the https://eips.ethereum.org/EIPS/eip-1363[ERC-1363].
+ *
+ * Defines an extension interface for ERC-20 tokens that supports executing code on a recipient contract
+ * after `transfer` or `transferFrom`, or code on a spender contract after `approve`, in a single transaction.
+ */
+interface IERC1363 is IERC20, IERC165 {
+    /*
+     * Note: the ERC-165 identifier for this interface is 0xb0202a11.
+     * 0xb0202a11 ===
+     *   bytes4(keccak256('transferAndCall(address,uint256)')) ^
+     *   bytes4(keccak256('transferAndCall(address,uint256,bytes)')) ^
+     *   bytes4(keccak256('transferFromAndCall(address,address,uint256)')) ^
+     *   bytes4(keccak256('transferFromAndCall(address,address,uint256,bytes)')) ^
+     *   bytes4(keccak256('approveAndCall(address,uint256)')) ^
+     *   bytes4(keccak256('approveAndCall(address,uint256,bytes)'))
+     */
+
+    /**
+     * @dev Moves a `value` amount of tokens from the caller's account to `to`
+     * and then calls {IERC1363Receiver-onTransferReceived} on `to`.
+     * @param to The address which you want to transfer to.
+     * @param value The amount of tokens to be transferred.
+     * @return A boolean value indicating whether the operation succeeded unless throwing.
+     */
+    function transferAndCall(address to, uint256 value) external returns (bool);
+
+    /**
+     * @dev Moves a `value` amount of tokens from the caller's account to `to`
+     * and then calls {IERC1363Receiver-onTransferReceived} on `to`.
+     * @param to The address which you want to transfer to.
+     * @param value The amount of tokens to be transferred.
+     * @param data Additional data with no specified format, sent in call to `to`.
+     * @return A boolean value indicating whether the operation succeeded unless throwing.
+     */
+    function transferAndCall(address to, uint256 value, bytes calldata data) external returns (bool);
+
+    /**
+     * @dev Moves a `value` amount of tokens from `from` to `to` using the allowance mechanism
+     * and then calls {IERC1363Receiver-onTransferReceived} on `to`.
+     * @param from The address which you want to send tokens from.
+     * @param to The address which you want to transfer to.
+     * @param value The amount of tokens to be transferred.
+     * @return A boolean value indicating whether the operation succeeded unless throwing.
+     */
+    function transferFromAndCall(address from, address to, uint256 value) external returns (bool);
+
+    /**
+     * @dev Moves a `value` amount of tokens from `from` to `to` using the allowance mechanism
+     * and then calls {IERC1363Receiver-onTransferReceived} on `to`.
+     * @param from The address which you want to send tokens from.
+     * @param to The address which you want to transfer to.
+     * @param value The amount of tokens to be transferred.
+     * @param data Additional data with no specified format, sent in call to `to`.
+     * @return A boolean value indicating whether the operation succeeded unless throwing.
+     */
+    function transferFromAndCall(address from, address to, uint256 value, bytes calldata data) external returns (bool);
+
+    /**
+     * @dev Sets a `value` amount of tokens as the allowance of `spender` over the
+     * caller's tokens and then calls {IERC1363Spender-onApprovalReceived} on `spender`.
+     * @param spender The address which will spend the funds.
+     * @param value The amount of tokens to be spent.
+     * @return A boolean value indicating whether the operation succeeded unless throwing.
+     */
+    function approveAndCall(address spender, uint256 value) external returns (bool);
+
+    /**
+     * @dev Sets a `value` amount of tokens as the allowance of `spender` over the
+     * caller's tokens and then calls {IERC1363Spender-onApprovalReceived} on `spender`.
+     * @param spender The address which will spend the funds.
+     * @param value The amount of tokens to be spent.
+     * @param data Additional data with no specified format, sent in call to `spender`.
+     * @return A boolean value indicating whether the operation succeeded unless throwing.
+     */
+    function approveAndCall(address spender, uint256 value, bytes calldata data) external returns (bool);
+}
+
+
+// SPDX-License-Identifier: MIT
+// OpenZeppelin Contracts (last updated v5.4.0) (interfaces/IERC165.sol)
+
+pragma solidity >=0.4.16;
+
+import {IERC165} from "../utils/introspection/IERC165.sol";
+
+
+// SPDX-License-Identifier: MIT
+// OpenZeppelin Contracts (last updated v5.4.0) (interfaces/IERC1967.sol)
+
+pragma solidity >=0.4.11;
+
+/**
+ * @dev ERC-1967: Proxy Storage Slots. This interface contains the events defined in the ERC.
+ */
+interface IERC1967 {
+    /**
+     * @dev Emitted when the implementation is upgraded.
+     */
+    event Upgraded(address indexed implementation);
+
+    /**
+     * @dev Emitted when the admin account has changed.
+     */
+    event AdminChanged(address previousAdmin, address newAdmin);
+
+    /**
+     * @dev Emitted when the beacon is changed.
+     */
+    event BeaconUpgraded(address indexed beacon);
+}
+
+
+// SPDX-License-Identifier: MIT
+// OpenZeppelin Contracts (last updated v5.4.0) (interfaces/IERC20.sol)
+
+pragma solidity >=0.4.16;
+
+import {IERC20} from "../token/ERC20/IERC20.sol";
+
+
+// SPDX-License-Identifier: MIT
+// OpenZeppelin Contracts (last updated v5.4.0) (interfaces/draft-IERC1822.sol)
+
+pragma solidity >=0.4.16;
+
+/**
+ * @dev ERC-1822: Universal Upgradeable Proxy Standard (UUPS) documents a method for upgradeability through a simplified
+ * proxy whose upgrades are fully controlled by the current implementation.
+ */
+interface IERC1822Proxiable {
+    /**
+     * @dev Returns the storage slot that the proxiable contract assumes is being used to store the implementation
+     * address.
+     *
+     * IMPORTANT: A proxy pointing at a proxiable contract should not be considered proxiable itself, because this risks
+     * bricking a proxy that upgrades to it, by delegating to itself until out of gas. Thus it is critical that this
+     * function revert if invoked through a proxy.
+     */
+    function proxiableUUID() external view returns (bytes32);
+}
+
+
+// SPDX-License-Identifier: MIT
+// OpenZeppelin Contracts (last updated v5.4.0) (proxy/ERC1967/ERC1967Utils.sol)
+
+pragma solidity ^0.8.21;
+
+import {IBeacon} from "../beacon/IBeacon.sol";
+import {IERC1967} from "../../interfaces/IERC1967.sol";
+import {Address} from "../../utils/Address.sol";
+import {StorageSlot} from "../../utils/StorageSlot.sol";
+
+/**
+ * @dev This library provides getters and event emitting update functions for
+ * https://eips.ethereum.org/EIPS/eip-1967[ERC-1967] slots.
+ */
+library ERC1967Utils {
+    /**
+     * @dev Storage slot with the address of the current implementation.
+     * This is the keccak-256 hash of "eip1967.proxy.implementation" subtracted by 1.
+     */
+    // solhint-disable-next-line private-vars-leading-underscore
+    bytes32 internal constant IMPLEMENTATION_SLOT = 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc;
+
+    /**
+     * @dev The `implementation` of the proxy is invalid.
+     */
+    error ERC1967InvalidImplementation(address implementation);
+
+    /**
+     * @dev The `admin` of the proxy is invalid.
+     */
+    error ERC1967InvalidAdmin(address admin);
+
+    /**
+     * @dev The `beacon` of the proxy is invalid.
+     */
+    error ERC1967InvalidBeacon(address beacon);
+
+    /**
+     * @dev An upgrade function sees `msg.value > 0` that may be lost.
+     */
+    error ERC1967NonPayable();
+
+    /**
+     * @dev Returns the current implementation address.
+     */
+    function getImplementation() internal view returns (address) {
+        return StorageSlot.getAddressSlot(IMPLEMENTATION_SLOT).value;
+    }
+
+    /**
+     * @dev Stores a new address in the ERC-1967 implementation slot.
+     */
+    function _setImplementation(address newImplementation) private {
+        if (newImplementation.code.length == 0) {
+            revert ERC1967InvalidImplementation(newImplementation);
+        }
+        StorageSlot.getAddressSlot(IMPLEMENTATION_SLOT).value = newImplementation;
+    }
+
+    /**
+     * @dev Performs implementation upgrade with additional setup call if data is nonempty.
+     * This function is payable only if the setup call is performed, otherwise `msg.value` is rejected
+     * to avoid stuck value in the contract.
+     *
+     * Emits an {IERC1967-Upgraded} event.
+     */
+    function upgradeToAndCall(address newImplementation, bytes memory data) internal {
+        _setImplementation(newImplementation);
+        emit IERC1967.Upgraded(newImplementation);
+
+        if (data.length > 0) {
+            Address.functionDelegateCall(newImplementation, data);
+        } else {
+            _checkNonPayable();
+        }
+    }
+
+    /**
+     * @dev Storage slot with the admin of the contract.
+     * This is the keccak-256 hash of "eip1967.proxy.admin" subtracted by 1.
+     */
+    // solhint-disable-next-line private-vars-leading-underscore
+    bytes32 internal constant ADMIN_SLOT = 0xb53127684a568b3173ae13b9f8a6016e243e63b6e8ee1178d6a717850b5d6103;
+
+    /**
+     * @dev Returns the current admin.
+     *
+     * TIP: To get this value clients can read directly from the storage slot shown below (specified by ERC-1967) using
+     * the https://eth.wiki/json-rpc/API#eth_getstorageat[`eth_getStorageAt`] RPC call.
+     * `0xb53127684a568b3173ae13b9f8a6016e243e63b6e8ee1178d6a717850b5d6103`
+     */
+    function getAdmin() internal view returns (address) {
+        return StorageSlot.getAddressSlot(ADMIN_SLOT).value;
+    }
+
+    /**
+     * @dev Stores a new address in the ERC-1967 admin slot.
+     */
+    function _setAdmin(address newAdmin) private {
+        if (newAdmin == address(0)) {
+            revert ERC1967InvalidAdmin(address(0));
+        }
+        StorageSlot.getAddressSlot(ADMIN_SLOT).value = newAdmin;
+    }
+
+    /**
+     * @dev Changes the admin of the proxy.
+     *
+     * Emits an {IERC1967-AdminChanged} event.
+     */
+    function changeAdmin(address newAdmin) internal {
+        emit IERC1967.AdminChanged(getAdmin(), newAdmin);
+        _setAdmin(newAdmin);
+    }
+
+    /**
+     * @dev The storage slot of the UpgradeableBeacon contract which defines the implementation for this proxy.
+     * This is the keccak-256 hash of "eip1967.proxy.beacon" subtracted by 1.
+     */
+    // solhint-disable-next-line private-vars-leading-underscore
+    bytes32 internal constant BEACON_SLOT = 0xa3f0ad74e5423aebfd80d3ef4346578335a9a72aeaee59ff6cb3582b35133d50;
+
+    /**
+     * @dev Returns the current beacon.
+     */
+    function getBeacon() internal view returns (address) {
+        return StorageSlot.getAddressSlot(BEACON_SLOT).value;
+    }
+
+    /**
+     * @dev Stores a new beacon in the ERC-1967 beacon slot.
+     */
+    function _setBeacon(address newBeacon) private {
+        if (newBeacon.code.length == 0) {
+            revert ERC1967InvalidBeacon(newBeacon);
+        }
+
+        StorageSlot.getAddressSlot(BEACON_SLOT).value = newBeacon;
+
+        address beaconImplementation = IBeacon(newBeacon).implementation();
+        if (beaconImplementation.code.length == 0) {
+            revert ERC1967InvalidImplementation(beaconImplementation);
+        }
+    }
+
+    /**
+     * @dev Change the beacon and trigger a setup call if data is nonempty.
+     * This function is payable only if the setup call is performed, otherwise `msg.value` is rejected
+     * to avoid stuck value in the contract.
+     *
+     * Emits an {IERC1967-BeaconUpgraded} event.
+     *
+     * CAUTION: Invoking this function has no effect on an instance of {BeaconProxy} since v5, since
+     * it uses an immutable beacon without looking at the value of the ERC-1967 beacon slot for
+     * efficiency.
+     */
+    function upgradeBeaconToAndCall(address newBeacon, bytes memory data) internal {
+        _setBeacon(newBeacon);
+        emit IERC1967.BeaconUpgraded(newBeacon);
+
+        if (data.length > 0) {
+            Address.functionDelegateCall(IBeacon(newBeacon).implementation(), data);
+        } else {
+            _checkNonPayable();
+        }
+    }
+
+    /**
+     * @dev Reverts if `msg.value` is not zero. It can be used to avoid `msg.value` stuck in the contract
+     * if an upgrade doesn't perform an initialization call.
+     */
+    function _checkNonPayable() private {
+        if (msg.value > 0) {
+            revert ERC1967NonPayable();
+        }
+    }
+}
+
+
+// SPDX-License-Identifier: MIT
+// OpenZeppelin Contracts (last updated v5.4.0) (proxy/beacon/IBeacon.sol)
+
+pragma solidity >=0.4.16;
+
+/**
+ * @dev This is the interface that {BeaconProxy} expects of its beacon.
+ */
+interface IBeacon {
+    /**
+     * @dev Must return an address that can be used as a delegate call target.
+     *
+     * {UpgradeableBeacon} will check that this address is a contract.
+     */
+    function implementation() external view returns (address);
+}
+
+
+// SPDX-License-Identifier: MIT
+// OpenZeppelin Contracts (last updated v5.4.0) (token/ERC20/IERC20.sol)
+
+pragma solidity >=0.4.16;
+
+/**
+ * @dev Interface of the ERC-20 standard as defined in the ERC.
+ */
+interface IERC20 {
+    /**
+     * @dev Emitted when `value` tokens are moved from one account (`from`) to
+     * another (`to`).
+     *
+     * Note that `value` may be zero.
+     */
+    event Transfer(address indexed from, address indexed to, uint256 value);
+
+    /**
+     * @dev Emitted when the allowance of a `spender` for an `owner` is set by
+     * a call to {approve}. `value` is the new allowance.
+     */
+    event Approval(address indexed owner, address indexed spender, uint256 value);
+
+    /**
+     * @dev Returns the value of tokens in existence.
+     */
+    function totalSupply() external view returns (uint256);
+
+    /**
+     * @dev Returns the value of tokens owned by `account`.
+     */
+    function balanceOf(address account) external view returns (uint256);
+
+    /**
+     * @dev Moves a `value` amount of tokens from the caller's account to `to`.
+     *
+     * Returns a boolean value indicating whether the operation succeeded.
+     *
+     * Emits a {Transfer} event.
+     */
+    function transfer(address to, uint256 value) external returns (bool);
+
+    /**
+     * @dev Returns the remaining number of tokens that `spender` will be
+     * allowed to spend on behalf of `owner` through {transferFrom}. This is
+     * zero by default.
+     *
+     * This value changes when {approve} or {transferFrom} are called.
+     */
+    function allowance(address owner, address spender) external view returns (uint256);
+
+    /**
+     * @dev Sets a `value` amount of tokens as the allowance of `spender` over the
+     * caller's tokens.
+     *
+     * Returns a boolean value indicating whether the operation succeeded.
+     *
+     * IMPORTANT: Beware that changing an allowance with this method brings the risk
+     * that someone may use both the old and the new allowance by unfortunate
+     * transaction ordering. One possible solution to mitigate this race
+     * condition is to first reduce the spender's allowance to 0 and set the
+     * desired value afterwards:
+     * https://github.com/ethereum/EIPs/issues/20#issuecomment-263524729
+     *
+     * Emits an {Approval} event.
+     */
+    function approve(address spender, uint256 value) external returns (bool);
+
+    /**
+     * @dev Moves a `value` amount of tokens from `from` to `to` using the
+     * allowance mechanism. `value` is then deducted from the caller's
+     * allowance.
+     *
+     * Returns a boolean value indicating whether the operation succeeded.
+     *
+     * Emits a {Transfer} event.
+     */
+    function transferFrom(address from, address to, uint256 value) external returns (bool);
+}
+
+
+// SPDX-License-Identifier: MIT
+// OpenZeppelin Contracts (last updated v5.3.0) (token/ERC20/utils/SafeERC20.sol)
+
+pragma solidity ^0.8.20;
+
+import {IERC20} from "../IERC20.sol";
+import {IERC1363} from "../../../interfaces/IERC1363.sol";
+
+/**
+ * @title SafeERC20
+ * @dev Wrappers around ERC-20 operations that throw on failure (when the token
+ * contract returns false). Tokens that return no value (and instead revert or
+ * throw on failure) are also supported, non-reverting calls are assumed to be
+ * successful.
+ * To use this library you can add a `using SafeERC20 for IERC20;` statement to your contract,
+ * which allows you to call the safe operations as `token.safeTransfer(...)`, etc.
+ */
+library SafeERC20 {
+    /**
+     * @dev An operation with an ERC-20 token failed.
+     */
+    error SafeERC20FailedOperation(address token);
+
+    /**
+     * @dev Indicates a failed `decreaseAllowance` request.
+     */
+    error SafeERC20FailedDecreaseAllowance(address spender, uint256 currentAllowance, uint256 requestedDecrease);
+
+    /**
+     * @dev Transfer `value` amount of `token` from the calling contract to `to`. If `token` returns no value,
+     * non-reverting calls are assumed to be successful.
+     */
+    function safeTransfer(IERC20 token, address to, uint256 value) internal {
+        if (!_safeTransfer(token, to, value, true)) {
+            revert SafeERC20FailedOperation(address(token));
+        }
+    }
+
+    /**
+     * @dev Transfer `value` amount of `token` from `from` to `to`, spending the approval given by `from` to the
+     * calling contract. If `token` returns no value, non-reverting calls are assumed to be successful.
+     */
+    function safeTransferFrom(IERC20 token, address from, address to, uint256 value) internal {
+        if (!_safeTransferFrom(token, from, to, value, true)) {
+            revert SafeERC20FailedOperation(address(token));
+        }
+    }
+
+    /**
+     * @dev Variant of {safeTransfer} that returns a bool instead of reverting if the operation is not successful.
+     */
+    function trySafeTransfer(IERC20 token, address to, uint256 value) internal returns (bool) {
+        return _safeTransfer(token, to, value, false);
+    }
+
+    /**
+     * @dev Variant of {safeTransferFrom} that returns a bool instead of reverting if the operation is not successful.
+     */
+    function trySafeTransferFrom(IERC20 token, address from, address to, uint256 value) internal returns (bool) {
+        return _safeTransferFrom(token, from, to, value, false);
+    }
+
+    /**
+     * @dev Increase the calling contract's allowance toward `spender` by `value`. If `token` returns no value,
+     * non-reverting calls are assumed to be successful.
+     *
+     * IMPORTANT: If the token implements ERC-7674 (ERC-20 with temporary allowance), and if the "client"
+     * smart contract uses ERC-7674 to set temporary allowances, then the "client" smart contract should avoid using
+     * this function. Performing a {safeIncreaseAllowance} or {safeDecreaseAllowance} operation on a token contract
+     * that has a non-zero temporary allowance (for that particular owner-spender) will result in unexpected behavior.
+     */
+    function safeIncreaseAllowance(IERC20 token, address spender, uint256 value) internal {
+        uint256 oldAllowance = token.allowance(address(this), spender);
+        forceApprove(token, spender, oldAllowance + value);
+    }
+
+    /**
+     * @dev Decrease the calling contract's allowance toward `spender` by `requestedDecrease`. If `token` returns no
+     * value, non-reverting calls are assumed to be successful.
+     *
+     * IMPORTANT: If the token implements ERC-7674 (ERC-20 with temporary allowance), and if the "client"
+     * smart contract uses ERC-7674 to set temporary allowances, then the "client" smart contract should avoid using
+     * this function. Performing a {safeIncreaseAllowance} or {safeDecreaseAllowance} operation on a token contract
+     * that has a non-zero temporary allowance (for that particular owner-spender) will result in unexpected behavior.
+     */
+    function safeDecreaseAllowance(IERC20 token, address spender, uint256 requestedDecrease) internal {
+        unchecked {
+            uint256 currentAllowance = token.allowance(address(this), spender);
+            if (currentAllowance < requestedDecrease) {
+                revert SafeERC20FailedDecreaseAllowance(spender, currentAllowance, requestedDecrease);
+            }
+            forceApprove(token, spender, currentAllowance - requestedDecrease);
+        }
+    }
+
+    /**
+     * @dev Set the calling contract's allowance toward `spender` to `value`. If `token` returns no value,
+     * non-reverting calls are assumed to be successful. Meant to be used with tokens that require the approval
+     * to be set to zero before setting it to a non-zero value, such as USDT.
+     *
+     * NOTE: If the token implements ERC-7674, this function will not modify any temporary allowance. This function
+     * only sets the "standard" allowance. Any temporary allowance will remain active, in addition to the value being
+     * set here.
+     */
+    function forceApprove(IERC20 token, address spender, uint256 value) internal {
+        if (!_safeApprove(token, spender, value, false)) {
+            if (!_safeApprove(token, spender, 0, true)) revert SafeERC20FailedOperation(address(token));
+            if (!_safeApprove(token, spender, value, true)) revert SafeERC20FailedOperation(address(token));
+        }
+    }
+
+    /**
+     * @dev Performs an {ERC1363} transferAndCall, with a fallback to the simple {ERC20} transfer if the target has no
+     * code. This can be used to implement an {ERC721}-like safe transfer that rely on {ERC1363} checks when
+     * targeting contracts.
+     *
+     * Reverts if the returned value is other than `true`.
+     */
+    function transferAndCallRelaxed(IERC1363 token, address to, uint256 value, bytes memory data) internal {
+        if (to.code.length == 0) {
+            safeTransfer(token, to, value);
+        } else if (!token.transferAndCall(to, value, data)) {
+            revert SafeERC20FailedOperation(address(token));
+        }
+    }
+
+    /**
+     * @dev Performs an {ERC1363} transferFromAndCall, with a fallback to the simple {ERC20} transferFrom if the target
+     * has no code. This can be used to implement an {ERC721}-like safe transfer that rely on {ERC1363} checks when
+     * targeting contracts.
+     *
+     * Reverts if the returned value is other than `true`.
+     */
+    function transferFromAndCallRelaxed(
+        IERC1363 token,
+        address from,
+        address to,
+        uint256 value,
+        bytes memory data
+    ) internal {
+        if (to.code.length == 0) {
+            safeTransferFrom(token, from, to, value);
+        } else if (!token.transferFromAndCall(from, to, value, data)) {
+            revert SafeERC20FailedOperation(address(token));
+        }
+    }
+
+    /**
+     * @dev Performs an {ERC1363} approveAndCall, with a fallback to the simple {ERC20} approve if the target has no
+     * code. This can be used to implement an {ERC721}-like safe transfer that rely on {ERC1363} checks when
+     * targeting contracts.
+     *
+     * NOTE: When the recipient address (`to`) has no code (i.e. is an EOA), this function behaves as {forceApprove}.
+     * Opposedly, when the recipient address (`to`) has code, this function only attempts to call {ERC1363-approveAndCall}
+     * once without retrying, and relies on the returned value to be true.
+     *
+     * Reverts if the returned value is other than `true`.
+     */
+    function approveAndCallRelaxed(IERC1363 token, address to, uint256 value, bytes memory data) internal {
+        if (to.code.length == 0) {
+            forceApprove(token, to, value);
+        } else if (!token.approveAndCall(to, value, data)) {
+            revert SafeERC20FailedOperation(address(token));
+        }
+    }
+
+    /**
+     * @dev Imitates a Solidity `token.transfer(to, value)` call, relaxing the requirement on the return value: the
+     * return value is optional (but if data is returned, it must not be false).
+     *
+     * @param token The token targeted by the call.
+     * @param to The recipient of the tokens
+     * @param value The amount of token to transfer
+     * @param bubble Behavior switch if the transfer call reverts: bubble the revert reason or return a false boolean.
+     */
+    function _safeTransfer(IERC20 token, address to, uint256 value, bool bubble) private returns (bool success) {
+        bytes4 selector = IERC20.transfer.selector;
+
+        assembly ("memory-safe") {
+            let fmp := mload(0x40)
+            mstore(0x00, selector)
+            mstore(0x04, and(to, shr(96, not(0))))
+            mstore(0x24, value)
+            success := call(gas(), token, 0, 0, 0x44, 0, 0x20)
+            // if call success and return is true, all is good.
+            // otherwise (not success or return is not true), we need to perform further checks
+            if iszero(and(success, eq(mload(0x00), 1))) {
+                // if the call was a failure and bubble is enabled, bubble the error
+                if and(iszero(success), bubble) {
+                    returndatacopy(fmp, 0, returndatasize())
+                    revert(fmp, returndatasize())
+                }
+                // if the return value is not true, then the call is only successful if:
+                // - the token address has code
+                // - the returndata is empty
+                success := and(success, and(iszero(returndatasize()), gt(extcodesize(token), 0)))
+            }
+            mstore(0x40, fmp)
+        }
+    }
+
+    /**
+     * @dev Imitates a Solidity `token.transferFrom(from, to, value)` call, relaxing the requirement on the return
+     * value: the return value is optional (but if data is returned, it must not be false).
+     *
+     * @param token The token targeted by the call.
+     * @param from The sender of the tokens
+     * @param to The recipient of the tokens
+     * @param value The amount of token to transfer
+     * @param bubble Behavior switch if the transfer call reverts: bubble the revert reason or return a false boolean.
+     */
+    function _safeTransferFrom(
+        IERC20 token,
+        address from,
+        address to,
+        uint256 value,
+        bool bubble
+    ) private returns (bool success) {
+        bytes4 selector = IERC20.transferFrom.selector;
+
+        assembly ("memory-safe") {
+            let fmp := mload(0x40)
+            mstore(0x00, selector)
+            mstore(0x04, and(from, shr(96, not(0))))
+            mstore(0x24, and(to, shr(96, not(0))))
+            mstore(0x44, value)
+            success := call(gas(), token, 0, 0, 0x64, 0, 0x20)
+            // if call success and return is true, all is good.
+            // otherwise (not success or return is not true), we need to perform further checks
+            if iszero(and(success, eq(mload(0x00), 1))) {
+                // if the call was a failure and bubble is enabled, bubble the error
+                if and(iszero(success), bubble) {
+                    returndatacopy(fmp, 0, returndatasize())
+                    revert(fmp, returndatasize())
+                }
+                // if the return value is not true, then the call is only successful if:
+                // - the token address has code
+                // - the returndata is empty
+                success := and(success, and(iszero(returndatasize()), gt(extcodesize(token), 0)))
+            }
+            mstore(0x40, fmp)
+            mstore(0x60, 0)
+        }
+    }
+
+    /**
+     * @dev Imitates a Solidity `token.approve(spender, value)` call, relaxing the requirement on the return value:
+     * the return value is optional (but if data is returned, it must not be false).
+     *
+     * @param token The token targeted by the call.
+     * @param spender The spender of the tokens
+     * @param value The amount of token to transfer
+     * @param bubble Behavior switch if the transfer call reverts: bubble the revert reason or return a false boolean.
+     */
+    function _safeApprove(IERC20 token, address spender, uint256 value, bool bubble) private returns (bool success) {
+        bytes4 selector = IERC20.approve.selector;
+
+        assembly ("memory-safe") {
+            let fmp := mload(0x40)
+            mstore(0x00, selector)
+            mstore(0x04, and(spender, shr(96, not(0))))
+            mstore(0x24, value)
+            success := call(gas(), token, 0, 0, 0x44, 0, 0x20)
+            // if call success and return is true, all is good.
+            // otherwise (not success or return is not true), we need to perform further checks
+            if iszero(and(success, eq(mload(0x00), 1))) {
+                // if the call was a failure and bubble is enabled, bubble the error
+                if and(iszero(success), bubble) {
+                    returndatacopy(fmp, 0, returndatasize())
+                    revert(fmp, returndatasize())
+                }
+                // if the return value is not true, then the call is only successful if:
+                // - the token address has code
+                // - the returndata is empty
+                success := and(success, and(iszero(returndatasize()), gt(extcodesize(token), 0)))
+            }
+            mstore(0x40, fmp)
+        }
+    }
+}
+
+
+// SPDX-License-Identifier: MIT
+// OpenZeppelin Contracts (last updated v5.4.0) (utils/Address.sol)
+
+pragma solidity ^0.8.20;
+
+import {Errors} from "./Errors.sol";
+
+/**
+ * @dev Collection of functions related to the address type
+ */
+library Address {
+    /**
+     * @dev There's no code at `target` (it is not a contract).
+     */
+    error AddressEmptyCode(address target);
+
+    /**
+     * @dev Replacement for Solidity's `transfer`: sends `amount` wei to
+     * `recipient`, forwarding all available gas and reverting on errors.
+     *
+     * https://eips.ethereum.org/EIPS/eip-1884[EIP1884] increases the gas cost
+     * of certain opcodes, possibly making contracts go over the 2300 gas limit
+     * imposed by `transfer`, making them unable to receive funds via
+     * `transfer`. {sendValue} removes this limitation.
+     *
+     * https://consensys.net/diligence/blog/2019/09/stop-using-soliditys-transfer-now/[Learn more].
+     *
+     * IMPORTANT: because control is transferred to `recipient`, care must be
+     * taken to not create reentrancy vulnerabilities. Consider using
+     * {ReentrancyGuard} or the
+     * https://solidity.readthedocs.io/en/v0.8.20/security-considerations.html#use-the-checks-effects-interactions-pattern[checks-effects-interactions pattern].
+     */
+    function sendValue(address payable recipient, uint256 amount) internal {
+        if (address(this).balance < amount) {
+            revert Errors.InsufficientBalance(address(this).balance, amount);
+        }
+
+        (bool success, bytes memory returndata) = recipient.call{value: amount}("");
+        if (!success) {
+            _revert(returndata);
+        }
+    }
+
+    /**
+     * @dev Performs a Solidity function call using a low level `call`. A
+     * plain `call` is an unsafe replacement for a function call: use this
+     * function instead.
+     *
+     * If `target` reverts with a revert reason or custom error, it is bubbled
+     * up by this function (like regular Solidity function calls). However, if
+     * the call reverted with no returned reason, this function reverts with a
+     * {Errors.FailedCall} error.
+     *
+     * Returns the raw returned data. To convert to the expected return value,
+     * use https://solidity.readthedocs.io/en/latest/units-and-global-variables.html?highlight=abi.decode#abi-encoding-and-decoding-functions[`abi.decode`].
+     *
+     * Requirements:
+     *
+     * - `target` must be a contract.
+     * - calling `target` with `data` must not revert.
+     */
+    function functionCall(address target, bytes memory data) internal returns (bytes memory) {
+        return functionCallWithValue(target, data, 0);
+    }
+
+    /**
+     * @dev Same as {xref-Address-functionCall-address-bytes-}[`functionCall`],
+     * but also transferring `value` wei to `target`.
+     *
+     * Requirements:
+     *
+     * - the calling contract must have an ETH balance of at least `value`.
+     * - the called Solidity function must be `payable`.
+     */
+    function functionCallWithValue(address target, bytes memory data, uint256 value) internal returns (bytes memory) {
+        if (address(this).balance < value) {
+            revert Errors.InsufficientBalance(address(this).balance, value);
+        }
+        (bool success, bytes memory returndata) = target.call{value: value}(data);
+        return verifyCallResultFromTarget(target, success, returndata);
+    }
+
+    /**
+     * @dev Same as {xref-Address-functionCall-address-bytes-}[`functionCall`],
+     * but performing a static call.
+     */
+    function functionStaticCall(address target, bytes memory data) internal view returns (bytes memory) {
+        (bool success, bytes memory returndata) = target.staticcall(data);
+        return verifyCallResultFromTarget(target, success, returnd
[truncated — full diff is 137,638 bytes]
> ```

> </details>

> > 💰 **Inherited supply authority** — holds `Core operator grant (10 grant(s): 0x193e3f0a, 0x398d2ce9, 0x48741376, 0x8456cb59 …)` on **Core**, upstream of `owner()` on **Stablecoin**. Access controls on this contract gate root token supply.

> 🔒 **Immutable References:** `registry()` → ResupplyRegistry, `core()` → Core

### > 🔴 `upgradeability (UUPS)`

> > ⚠️ **CRITICAL** — Upgradeability allows arbitrary code replacement. Must be behind both a Multisig AND a Timelock.

> **Privileged write functions:**  
> **Capabilities:** ⬆️ **UPGRADE**
> - `upgradeTo(address)` — Upgrade proxy implementation to a new address `[UPGRADE]`
> - `upgradeToAndCall(address,bytes)` — Upgrade proxy implementation and call an initializer `[UPGRADE]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xc07e000044F95655c11fda4cD37F70A94d7e0a7d` | [↳ Core](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `owner()`

> **Privileged write functions:**
> - `setGuardian(address _guardian)`
> - `setGuardedRegistryKey(string memory _key, bool _guarded)`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xc07e000044F95655c11fda4cD37F70A94d7e0a7d` | [↳ Core](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) | 🟠 HIGH | — | Storage only |  |

### > 🟢 `guardian()` · 🏛️ governance

> **Privileged write functions:**  
> **Capabilities:** ⚙️ **CONFIG** ⏸️ **PAUSE**
> - `pauseAllPairs()` `[PAUSE]`
> - `pausePair(address pair)` `[PAUSE]`
> - `cancelProposal(uint256 proposalId)`
> - `updateProposalDescription(uint256 proposalId, string calldata newDescription)`
> - `setRegistryAddress(string memory _key, address _address)` `[CONFIG]`
> - `revokeSwapperApprovals(string calldata key)`
> - `pauseIPWithdrawals()` — Pause IP Withdrawals by setting the withdraw window to 0 / `[PAUSE]`
> - `cancelRamp(address _pair)` — Cancel borrow limit ramp for a pair on BorrowLimitController /
> - `updateRedemptionGuardSettings(bool guardEnabled, uint256 priceThreshold)` `[PAUSE]`
> - `setRateCalculator(address _pair, address _rateCalculator, bool _updateInterest)` — Set the interest rate calculator for a pair /
> - `recoverERC20(IERC20 token)`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xFE11a5009f2121622271e7dd0FD470264e076af6` | [↳ Gnosis Safe 3/5](#c-0xfe11a5009f2121622271e7dd0fd470264e076af6) | 🟢 LOW | — | Storage+Events | 3/5 signers |

> **Signers of `Gnosis Safe 3/5` (0xFE11...6af6):**

> | Signer | Type | Owner Since | Notes |
> |---|---|---|---|
> | `0x4D1b56274C01481C0312fCa332016d83512BEEe3` | EOA | 2026-01-04 | EOA |
> | `0xBd0a74e51729a4D0B92742e67183C4cBc97bCA92` | EOA | 2026-04-20 | EOA |
> | `0x1101c94c6001e4074Ad4dBAd5Ad08117979cA9D4` | EOA | — | EOA |
> | `0x1B1D2806dE441eaaAc7f6677bd15DFa937A5b97c` | EOA | 2026-05-24 | EOA |
> | `0xAAc0aa431c237C2C0B5f041c8e59B3f1a43aC78F` | EOA ⚠️ Hot wallet (3,092 txs) | — | EOA |

> **Quorum history:**
>   - 2025-03-17: ⚪ unchanged 3 → 3

### > 🟠 `CORE()`

> **Privileged write functions:**
> - `setGuardian(address _guardian)`
> - `setGuardedRegistryKey(string memory _key, bool _guarded)`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xc07e000044F95655c11fda4cD37F70A94d7e0a7d` | [↳ Core](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) | 🟠 HIGH | — | Storage only |  |

> #### 🔧 Permissioned Parameters

> **`guardian`**

> | Field | Value |
> |---|---|
> | Current Value | `0xFE11a5009f2121622271e7dd0FD470264e076af6` |
> | Setter | `setGuardian(address _guardian)` |
> | Gated by | `CORE(), owner()` |
> | Tags | — |
> | Last changed | 2025-08-13 |
> | Changed by | `0xFE11...6af6` (Gnosis Safe 3/5) |
> | Total changes | 1 |

> **Recent changes:**

> | # | Value | Set By | Date |
> |---|---|---|---|
> | 1 | `0xFE11a5009f2121622271e7dd0FD470264e076af6` | `0xFE11...6af6` (Gnosis Safe 3/5) | 2025-08-13 |

> **`pauseAllPairs`** ❄️ **DORMANT** 🔴 **SILENT** *(no event)*

> > 🔴 **Silent setter** — no change event emitted. History reconstructed from calldata (txlist, Safe, Timelock, Governor); pre-governance eras may be missing.

> > This parameter has never been changed since deployment.

> | Field | Value |
> |---|---|
> | Setter | `pauseAllPairs()` |
> | Gated by | `guardian()` |
> | Tags | `PAUSE` |
> | Last called | — |
> | Called by | — |
> | Total calls | 0 ❄️ |

> **`pauseIPWithdrawals`** ❄️ **DORMANT** 🔴 **SILENT** *(no event)*

> > 🔴 **Silent setter** — no change event emitted. History reconstructed from calldata (txlist, Safe, Timelock, Governor); pre-governance eras may be missing.

> > This parameter has never been changed since deployment.

> | Field | Value |
> |---|---|
> | Setter | `pauseIPWithdrawals()` |
> | Gated by | `guardian()` |
> | Tags | `PAUSE` |
> | Last called | — |
> | Called by | — |
> | Total calls | 0 ❄️ |

> **`pausePair`** *(per-asset)*

> | Field | Value |
> |---|---|
> | Setter | `pausePair(address pair)` |
> | Gated by | `guardian()` |
> | Tags | `PAUSE` |
> | Last called | 2026-03-16 |
> | Called by | `0xFE11...6af6` (Gnosis Safe 3/5) |
> | Total calls | 3 |

> **Recent changes:**

> | # | Asset | Value | Set By | Date |
> |---|---|---|---|---|
> | 1 | Resupply Pair (CurveLend: crvUSD/sDOLA) - 2 | `(Safe-mediated)` | `0xFE11...6af6` (Gnosis Safe 3/5) | 2026-03-16 |
> | 2 | Resupply Pair (CurveLend: crvUSD/sfrxUSD) - 1 | `(Safe-mediated)` | `0xFE11...6af6` (Gnosis Safe 3/5) | 2026-02-04 |
> | 3 | Resupply Pair (CurveLend: crvUSD/fxSAVE) - 1 | `(Safe-mediated)` | `0xFE11...6af6` (Gnosis Safe 3/5) | 2026-02-01 |

> **`updateRedemptionGuardSettings`** ❄️ **DORMANT** 🔴 **SILENT** *(no event)*

> > 🔴 **Silent setter** — no change event emitted. History reconstructed from calldata (txlist, Safe, Timelock, Governor); pre-governance eras may be missing.

> > This parameter has never been changed since deployment.

> | Field | Value |
> |---|---|
> | Setter | `updateRedemptionGuardSettings(bool guardEnabled, uint256 priceThreshold)` |
> | Gated by | `guardian()` |
> | Tags | `PAUSE` |
> | Last called | — |
> | Called by | — |
> | Total calls | 0 ❄️ |

---
<a id="c-0x5555555558b7309ecb0fbb23e609ec3c6f74c2ea"></a>
## > ResupplyPairDeployer `0x5555555558B7309ecB0FbB23e609ec3c6f74C2Ea`

> *6 roles · 5 members · 7 functions*

> > 💰 **Inherited supply authority** — holds `pairDeployer (Core operator grant)` on **Core**, upstream of `owner()` on **Stablecoin**. Access controls on this contract gate root token supply.

> 🔒 **Immutable References:** `contractAddress1()` → Contract, `registry()` → ResupplyRegistry, `contractAddress2()` → Contract, `core()` → Core, `govToken()` → RSUP (GovToken)

### > 🟠 `owner()`

> **Privileged write functions:**  
> **Capabilities:** 💰 **SUPPLY** ⬆️ **UPGRADE**
> - `setCreationCode(bytes calldata _creationCode)` — The ```setCreationCode``` function sets the bytecode for the ResupplyPair splits the data if necessary to accommodate creation code that is slightly larger than 13kb `[UPGRADE]`
> - `setDefaultConfigData(address _oracle, address _rateCalculator, uint256 _maxLTV, uint256 _initialBorrowLimit, uint256 _liquidationFee, uint256 _mintFee, uint256 _protocolRedemptionFee)` — The `setDefaultConfigData` function sets the default configuration data for deployments `[SUPPLY]`
> - `addSupportedProtocol(string memory _protocolName, uint256 _amountToBurn, uint256 _minShareBurnAmount, bytes4 _borrowTokenSig, bytes4 _collateralTokenSig)` — The `addSupportedProtocol` function adds a new protocol configuration to the registry
> - `setApprovedDeployer(address _deployer, bool _approved)`
> - `updateSupportedProtocol(uint256 _protocolId, string memory _protocolName, uint256 _amountToBurn, uint256 _minShareBurnAmount, bytes4 _borrowTokenSig, bytes4 _collateralTokenSig)` — The `updateSupportedProtocol` function updates the supported protocol configuration
> - `deploy(uint256 _protocolId, bytes memory _configData, address _underlyingStaking, uint256 _underlyingStakingId)` — The ```deploy``` function allows the deployment of a ResupplyPair with custom config data Custom config deployments are available to owner only. Approved deployers must use default config. Each deployment also registers the pair in the registry, activating the specified borrow limit.
> - `deployWithDefaultConfig(uint256 _protocolId, address _collateral, address _underlyingStaking, uint256 _underlyingStakingId)` — This ```deploy``` function allows the deployment of a ResupplyPair using default config data All deployments by approved deployers use default config. Each deployment also registers the pair in the registry, activating the specified borrow limit.

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xc07e000044F95655c11fda4cD37F70A94d7e0a7d` | [↳ Core](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) | 🟠 HIGH | — | Storage only |  |

> #### 🔧 Permissioned Parameters

> **`approvedDeployers`** *(per-asset)*

> | Asset | Current Value |
> |---|---|
> | Gnosis Safe 3/5 `0xFE11...6af6` | `True` |

> | Field | Value |
> |---|---|
> | Setter | `setApprovedDeployer(address _deployer, bool _approved)` |
> | Gated by | `owner()` |
> | Tags | — |
> | Last changed | 2025-08-13 |
> | Changed by | `0xe5Bc...419f` |
> | Total changes | 1 |

> **Recent changes:**

> | # | Asset | Value | Set By | Date |
> |---|---|---|---|---|
> | 1 | Gnosis Safe 3/5 | `—` | `0xe5Bc...419f` | 2025-08-13 |

> #### 💰 Supply Actions

> _Mint / redeem / burn call tracking — last 5 calls per function, total counts preserved._

> **`setDefaultConfigData`** *(per-asset)*

> | Field | Value |
> |---|---|
> | Setter | `setDefaultConfigData(address _oracle, address _rateCalculator, uint256 _maxLTV, uint256 _initialBorrowLimit, uint256 _liquidationFee, uint256 _mintFee, uint256 _protocolRedemptionFee)` |
> | Gated by | `owner()` |
> | Tags | `SUPPLY` |
> | Last called | 2026-06-16 |
> | Called by | `0xe5Bc...419f` |
> | Total calls | 4 |

> **Recent changes:**

> | # | Asset | Value | Set By | Date |
> |---|---|---|---|---|
> | 1 | BasicVaultOracle | `50000000000000000 (0.050000e18)` | `0xe5Bc...419f` | 2026-06-16 |
> | 2 | BasicVaultOracle | `50000000000000000 (0.050000e18)` | `0xfC4B...E4c1` | 2026-02-21 |
> | 3 | BasicVaultOracle | `200000000000000000 (0.200000e18)` | `0xfC4B...E4c1` | 2026-02-05 |
> | 4 | BasicVaultOracle | `200000000000000000 (0.200000e18)` | `0xe5Bc...419f` | 2025-08-13 |

---
<a id="c-0x3f7c15d053ab332d194d0040815e466d34387e40"></a>
## > ERC1967Proxy `0x3F7C15d053Ab332D194D0040815E466d34387E40`

> *1 role · 1 member · 2 functions*

> > ✅ **Proxy — immutable** (UUPS, impl exposes no upgrade function) — impl: `0x79Fd322a6619292Bc08ac0B3b58B593FF4FeC51F`

> **Proxy History (4 events):**

> | # | Date | Event | Address | Key Changes | Tx |
> |---|---|---|---|---|---|
> | 1 | 2026-02-10 | Upgrade | `0x67BA...6F69` | Initial deployment | [0xa551bfec54994df0252f953223908307fc177ba8ea7871dd92a73c0392442f01](https://etherscan.io/tx/0xa551bfec54994df0252f953223908307fc177ba8ea7871dd92a73c0392442f01) |
> | 2 | 2026-08-14 | Upgrade | `0x127a...8D2b` | +1 fn; added `revokeAllApprovals()`; 📝 src +498/-449 | [0x831b6a8c497082902cafa4126b02ebb895a468ddaa161ba3848e36dfcefa1a41](https://etherscan.io/tx/0x831b6a8c497082902cafa4126b02ebb895a468ddaa161ba3848e36dfcefa1a41) |
> | 3 | 2026-08-16 | Upgrade | `0x6B7C...d8a4` | 📝 src +41/-2 | [0x86d0ad91245be27579ca487ea888e4b059a444def42971418057c912b7243c25](https://etherscan.io/tx/0x86d0ad91245be27579ca487ea888e4b059a444def42971418057c912b7243c25) |
> | 4 | 2026-12-18 | Upgrade | `0x79Fd...C51F` | -8 fn; removed `UPGRADE_INTERFACE_VERSION()`; removed `approveRH()`; removed `approvedCallers(address)`; removed `initialize(address,address[])`; removed `owner()`; removed `revokeAllApprovals()`; removed `setApprovedCaller(address,bool)`; removed `upgradeToAndCall(address,bytes)` | [0x3cf3ffd842cb1ee44b241680dbadfc21e43e1628092b96a09389eb9fa2a59c9e](https://etherscan.io/tx/0x3cf3ffd842cb1ee44b241680dbadfc21e43e1628092b96a09389eb9fa2a59c9e) |

> <details>
> <summary>📝 Source diff — upgrade #2 (<code>0x67BA...6F69</code> → <code>0x127a...8D2b</code>): +498/-449 lines</summary>

> ```diff
--- old_impl
+++ new_impl
@@ -8,29 +8,76 @@
 import { IERC3156FlashLender } from "@openzeppelin/contracts/interfaces/IERC3156FlashLender.sol";
 import { ICurveExchange } from "src/interfaces/curve/ICurveExchange.sol";
 import { IERC4626 } from "src/interfaces/IERC4626.sol";
+import { IFrxUsd } from "src/interfaces/frax/IFrxUsd.sol";
+import { IMorpho, IMorphoFlashLoanCallback } from "src/interfaces/IMorpho.sol";
+import { IRedemptionHandler } from "src/interfaces/IRedemptionHandler.sol";
+import { IRedemptionOperatorKeeper } from "src/interfaces/IRedemptionOperatorKeeper.sol";
+import { IResupplyPair } from "src/interfaces/IResupplyPair.sol";
 import { IResupplyRegistry } from "src/interfaces/IResupplyRegistry.sol";
-import { IResupplyPair } from "src/interfaces/IResupplyPair.sol";
-import { IRedemptionHandler } from "src/interfaces/IRedemptionHandler.sol";
-import { IFraxLoan, IFraxLoanCallback } from "src/interfaces/IFraxLoan.sol";
 import { BaseUpgradeableOperator } from "src/dao/operators/BaseUpgradeableOperator.sol";
 
-contract RedemptionOperator is BaseUpgradeableOperator, ReentrancyGuardUpgradeable, IERC3156FlashBorrower, IFraxLoanCallback {
+contract RedemptionOperator is BaseUpgradeableOperator, ReentrancyGuardUpgradeable, IERC3156FlashBorrower, IMorphoFlashLoanCallback, IRedemptionOperatorKeeper {
     using SafeERC20 for IERC20;
 
+    uint8 internal constant ROUTE_NONE = 0;
+    uint8 internal constant ROUTE_CRVUSD_TO_CRVUSD = 1;
+    uint8 internal constant ROUTE_CRVUSD_TO_FRXUSD = 2;
+    uint8 internal constant ROUTE_USDC_TO_FRXUSD = 3;
+
+    uint256 internal constant USDC_WAD_SCALE = 1e12;
+
+    struct CallbackData {
+        address caller;
+        address pair;
+        uint8 routeId;
+        uint256 loanAmount;
+        uint256 minReusdFromSwap;
+        uint256 minProfit;
+        uint256 maxFeePct;
+    }
+
+    struct FundingQuote {
+        bool available;
+        uint8 routeId;
+        uint256 loanAmount;
+        uint256 redeemAmount;
+        uint256 settlementAmount;
+    }
+
+    struct FundingQuotes {
+        FundingQuote crvToCrv;
+        FundingQuote crvToFrx;
+        FundingQuote usdcToFrx;
+    }
+
+    struct RedemptionQuote {
+        bool available;
+        uint256 underlyingAmount;
+        uint256 collateralShares;
+    }
+
+    struct BestQuote {
+        address pair;
+        uint256 expectedProfit;
+        uint256 redeemAmount;
+        uint8 routeId;
+        address loanAsset;
+        uint256 loanAmount;
+    }
+
     bytes32 private constant FLASH_CALLBACK_SUCCESS = keccak256("ERC3156FlashBorrower.onFlashLoan");
-
-    uint256 public constant MIN_FLASH = 5_000e18;
-    uint256 public constant MIN_PROFIT = 5e18;
 
     address public constant registry = 0x10101010E0C3171D894B71B3400668aF311e7D94;
     address public constant reusd = 0x57aB1E0003F623289CD798B1824Be09a793e4Bec;
     address public constant treasury = 0x4444444455bF42de586A88426E5412971eA48324;
     address public constant crvUsd = 0xf939E0A03FB07F59A73314E73794Be0E57ac1b4E;
     address public constant frxUsd = 0xCAcd6fd266aF91b8AeD52aCCc382b4e165586E29;
+    address public constant usdc = 0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48;
     address public constant sCrvUsd = 0x0655977FEb2f289A4aB78af67BAB0d17aAb84367;
     address public constant sFrxUsd = 0xcf62F905562626CfcDD2261162a51fd02Fc9c5b6;
     address public constant crvUsdFlashLender = 0x26dE7861e213A5351F6ED767d00e0839930e9eE1;
-    address public constant frxUsdFlashLender = 0xeeb6b2Feef7BeDb28b9Fa70E1724ea5FC37d42AB;
+    address public constant morpho = 0xBBBBBbbBBb9cC5e90e3b3Af64bdAF62C37EEFFCb;
+    address public constant frxUsdCustodian = 0x4F95C5bA0C7c69FB2f9340E190cCeE890B3bd87c;
     address public constant reusdScrvPool = 0xc522A6606BBA746d7960404F22a3DB936B6F4F50;
     address public constant reusdSfrxPool = 0xed785Af60bEd688baa8990cD5c4166221599A441;
     address public constant frxusdSfrxusdPool = 0xF292eB6c5dcb693Eaaf392D0562a01C3710E5978;
@@ -48,20 +95,17 @@
 
     mapping(address => bool) public approvedCallers;
     address public manager;
+    bytes32 private activeCallbackHash;
 
     event CallerApproved(address indexed account, bool status);
     event ManagerSet(address indexed manager);
-    event RedemptionExecuted(
-        address indexed caller,
-        address indexed pair,
-        address indexed loanAsset,
-        uint256 flashAmount,
-        uint256 reusdAmount,
-        uint256 profit
-    );
+    event RedemptionExecuted(address indexed caller, address indexed pair, uint8 indexed routeId, address loanAsset, uint256 loanAmount, uint256 reusdAmount, uint256 profit);
     event Swept(address indexed token, address indexed to, uint256 amount);
 
-    constructor() {_disableInitializers();}
+    /// @custom:oz-upgrades-unsafe-allow constructor
+    constructor() {
+        _disableInitializers();
+    }
 
     modifier onlyApproved() {
         require(approvedCallers[msg.sender], "caller !approved");
@@ -76,7 +120,7 @@
     function initialize(address _manager, address[] calldata _callers) external initializer {
         require(_manager != address(0), "invalid manager");
         __ReentrancyGuard_init();
-        _setApprovals();
+        _setApprovals(type(uint256).max);
 
         manager = _manager;
         emit ManagerSet(_manager);
@@ -90,8 +134,12 @@
         }
     }
 
-    function setApprovals() external {
-        _setApprovals();
+    function setApprovals() external onlyOwnerOrManager {
+        _setApprovals(type(uint256).max);
+    }
+
+    function revokeAllApprovals() external onlyOwnerOrManager {
+        _setApprovals(0);
     }
 
     function setManager(address _manager) external onlyOwner {
@@ -106,281 +154,288 @@
         emit CallerApproved(_caller, _status);
     }
 
-
-    /// @notice Approved-only redemption with caller-supplied parameters.
-    /// @param bestPair Pair to redeem against.
-    /// @param flashAmount Amount to flash borrow for the attempt.
-    /// @param minReusdFromSwap Minimum reUSD out from the Curve swap.
-    /// @param minProfit Minimum profit required in the borrowed asset.
+    /// @notice Executes exactly one previously quoted redemption route.
+    /// @param bestPair Pair returned by `isProfitable`.
+    /// @param routeId Append-only route identifier returned by `isProfitable`.
+    /// @param loanAmount Native-unit loan amount returned by `isProfitable`.
+    /// @param minReusdFromSwap Minimum reUSD acquired before redemption.
+    /// @param minProfit Minimum realized profit, denominated in crvUSD.
     /// @param maxFeePct Max redemption fee percentage (1e18 precision).
-    function executeRedemption(
-        address bestPair,
-        uint256 flashAmount,
-        uint256 minReusdFromSwap,
-        uint256 minProfit,
-        uint256 maxFeePct
-    ) external onlyApproved nonReentrant {
-        require(flashAmount != 0, "invalid flash amount");
-
-        IResupplyPair pair = IResupplyPair(bestPair);
-        address underlyingAsset = pair.underlying();
-        address loanAsset = underlyingAsset;
-        if (underlyingAsset == frxUsd) {
-            uint256 frxAvailable = IERC20(frxUsd).balanceOf(frxUsdFlashLender);
-            if (flashAmount > frxAvailable) {
-                loanAsset = crvUsd;
+    function executeRedemption(address bestPair, uint8 routeId, uint256 loanAmount, uint256 minReusdFromSwap, uint256 minProfit, uint256 maxFeePct) external override onlyApproved nonReentrant {
+        require(loanAmount != 0, "invalid loan amount");
+        require(minProfit != 0, "invalid min profit");
+        require(activeCallbackHash == bytes32(0), "execution active");
+
+        (address loanAsset, address lender, address pairUnderlying) = _routeConfiguration(routeId);
+        require(IResupplyPair(bestPair).underlying() == pairUnderlying, "incompatible pair");
+
+        bytes memory data = abi.encode(CallbackData({ caller: msg.sender, pair: bestPair, routeId: routeId, loanAmount: loanAmount, minReusdFromSwap: minReusdFromSwap, minProfit: minProfit, maxFeePct: maxFeePct }));
+        activeCallbackHash = keccak256(data);
+
+        if (lender == crvUsdFlashLender) {
+            bool success = IERC3156FlashLender(lender).flashLoan(IERC3156FlashBorrower(address(this)), loanAsset, loanAmount, data);
+            require(success, "flash loan failed");
+        } else {
+            IMorpho(lender).flashLoan(loanAsset, loanAmount, data);
+        }
+        require(activeCallbackHash == bytes32(0), "callback not executed");
+    }
+
+    /// @notice Finds the globally most profitable route and pair for a stablecoin notional.
+    /// @dev Profit is crvUSD-denominated. Loan amount is returned in the loan asset's native units.
+    function isProfitable(uint256 notionalWad) external view override returns (address bestPair, uint256 expectedProfit, uint256 redeemAmount, uint8 routeId, address loanAsset, uint256 loanAmount) {
+        if (notionalWad == 0) return (address(0), 0, 0, ROUTE_NONE, address(0), 0);
+
+        FundingQuotes memory funding = _quoteFundingRoutes(notionalWad);
+        BestQuote memory best;
+
+        address[] memory pairs = IResupplyRegistry(registry).getAllPairAddresses();
+        address handler = _redemptionHandler();
+
+        for (uint256 i = 0; i < pairs.length; i++) {
+            address pairAddress = pairs[i];
+            IResupplyPair pair = IResupplyPair(pairAddress);
+            address underlying = pair.underlying();
+
+            if (underlying == crvUsd && funding.crvToCrv.available) {
+                best = _scoreCrvUsdPair(best, pairAddress, pair, handler, funding.crvToCrv);
+            } else if (underlying == frxUsd) {
+                best = _scoreFrxUsdPair(best, pairAddress, pair, handler, funding);
             }
         }
 
-        bytes memory data = abi.encode(
-            msg.sender,
-            bestPair,
-            underlyingAsset,
-            loanAsset,
-            flashAmount,
-            minReusdFromSwap,
-            minProfit,
-            maxFeePct
-        );
-        if (loanAsset == crvUsd) {
-            IERC3156FlashLender(crvUsdFlashLender).flashLoan(
-                IERC3156FlashBorrower(address(this)),
-                loanAsset,
-                flashAmount,
-                data
-            );
+        return (best.pair, best.expectedProfit, best.redeemAmount, best.routeId, best.loanAsset, best.loanAmount);
+    }
+
+    function _quoteFundingRoutes(uint256 notionalWad) internal view returns (FundingQuotes memory funding) {
+        IFrxUsd frxUsdToken = IFrxUsd(frxUsd);
+        bool frxUsdEnabled = !frxUsdToken.isPaused();
+
+        IERC3156FlashLender crvLender = IERC3156FlashLender(crvUsdFlashLender);
+        if (crvLender.maxFlashLoan(crvUsd) >= notionalWad) {
+            uint256 repaymentAmount = notionalWad + crvLender.flashFee(crvUsd, notionalWad);
+            uint256 crvPairRedeem = _quoteAcquisition(ROUTE_CRVUSD_TO_CRVUSD, notionalWad);
+            uint256 frxPairRedeem = frxUsdEnabled ? _quoteAcquisition(ROUTE_CRVUSD_TO_FRXUSD, notionalWad) : 0;
+
+            funding.crvToCrv = FundingQuote({ available: crvPairRedeem != 0, routeId: ROUTE_CRVUSD_TO_CRVUSD, loanAmount: notionalWad, redeemAmount: crvPairRedeem, settlementAmount: repaymentAmount });
+            funding.crvToFrx = FundingQuote({ available: frxPairRedeem != 0, routeId: ROUTE_CRVUSD_TO_FRXUSD, loanAmount: notionalWad, redeemAmount: frxPairRedeem, settlementAmount: repaymentAmount });
+        }
+
+        uint256 usdcLoanAmount = notionalWad / USDC_WAD_SCALE;
+        if (frxUsdEnabled && usdcLoanAmount != 0 && IERC20(usdc).balanceOf(morpho) >= usdcLoanAmount && IERC4626(frxUsdCustodian).maxDeposit(address(this)) >= usdcLoanAmount && frxUsdToken.minters(frxUsdCustodian)) {
+            uint256 redeemAmount = _quoteAcquisition(ROUTE_USDC_TO_FRXUSD, usdcLoanAmount);
+            if (redeemAmount == 0) return funding;
+
+            uint256 frxUsdForRepayment = IERC4626(frxUsdCustodian).previewWithdraw(usdcLoanAmount);
+            funding.usdcToFrx = FundingQuote({ available: frxUsdForRepayment != 0, routeId: ROUTE_USDC_TO_FRXUSD, loanAmount: usdcLoanAmount, redeemAmount: redeemAmount, settlementAmount: frxUsdForRepayment });
+        }
+    }
+
+    function _scoreCrvUsdPair(BestQuote memory best, address pairAddress, IResupplyPair pair, address handler, FundingQuote memory funding) internal view returns (BestQuote memory) {
+        uint256 minimumRedemption = pair.minimumRedemption();
+        RedemptionQuote memory redemption = _previewRedemption(pairAddress, handler, funding, minimumRedemption);
+        if (!redemption.available) return best;
+
+        uint256 maxCollateralRedeem = IERC4626(pair.collateral()).maxRedeem(pairAddress);
+        if (redemption.collateralShares > maxCollateralRedeem) return best;
+        return _score(best, pairAddress, funding, redemption.underlyingAmount);
+    }
+
+    function _scoreFrxUsdPair(BestQuote memory best, address pairAddress, IResupplyPair pair, address handler, FundingQuotes memory funding) internal view returns (BestQuote memory) {
+        if (!funding.crvToFrx.available && !funding.usdcToFrx.available) return best;
+
+        uint256 minimumRedemption = pair.minimumRedemption();
+        RedemptionQuote memory crvRedemption = _previewRedemption(pairAddress, handler, funding.crvToFrx, minimumRedemption);
+        RedemptionQuote memory usdcRedemption = _previewRedemption(pairAddress, handler, funding.usdcToFrx, minimumRedemption);
+        if (!crvRedemption.available && !usdcRedemption.available) return best;
+
+        uint256 maxCollateralRedeem = IERC4626(pair.collateral()).maxRedeem(pairAddress);
+        if (crvRedemption.available && crvRedemption.collateralShares <= maxCollateralRedeem) {
+            best = _score(best, pairAddress, funding.crvToFrx, crvRedemption.underlyingAmount);
+        }
+        if (usdcRedemption.available && usdcRedemption.collateralShares <= maxCollateralRedeem) {
+            best = _score(best, pairAddress, funding.usdcToFrx, usdcRedemption.underlyingAmount);
+        }
+        return best;
+    }
+
+    function _previewRedemption(address pair, address handler, FundingQuote memory funding, uint256 minimumRedemption) internal view returns (RedemptionQuote memory redemption) {
+        if (!funding.available || funding.redeemAmount < minimumRedemption) return redemption;
+
+        (redemption.underlyingAmount, redemption.collateralShares,) = IRedemptionHandler(handler).previewRedeem(pair, funding.redeemAmount);
+        redemption.available = redemption.underlyingAmount != 0;
+    }
+
+    function _score(BestQuote memory best, address pair, FundingQuote memory funding, uint256 underlyingAmount) internal view returns (BestQuote memory) {
+        uint256 candidateProfit = _quoteProfit(funding, underlyingAmount);
+        if (candidateProfit == 0) return best;
+        if (candidateProfit < best.expectedProfit || (candidateProfit == best.expectedProfit && best.routeId != ROUTE_NONE && funding.routeId >= best.routeId)) return best;
+
+        best.pair = pair;
+        best.expectedProfit = candidateProfit;
+        best.redeemAmount = funding.redeemAmount;
+        best.routeId = funding.routeId;
+        best.loanAsset = _loanAsset(funding.routeId);
+        best.loanAmount = funding.loanAmount;
+        return best;
+    }
+
+    function _quoteProfit(FundingQuote memory funding, uint256 underlyingAmount) internal view returns (uint256) {
+        if (funding.routeId == ROUTE_USDC_TO_FRXUSD) {
+            if (underlyingAmount <= funding.settlementAmount) return 0;
+            return ICurveExchange(crvUsdFrxUsdPool).get_dy(frxUsdIndexFrxPool, crvUsdIndexFrxPool, underlyingAmount - funding.settlementAmount);
+        }
+
+        uint256 crvUsdProceeds = underlyingAmount;
+        if (funding.routeId == ROUTE_CRVUSD_TO_FRXUSD) {
+            crvUsdProceeds = ICurveExchange(crvUsdFrxUsdPool).get_dy(frxUsdIndexFrxPool, crvUsdIndexFrxPool, underlyingAmount);
+        }
+        if (crvUsdProceeds <= funding.settlementAmount) return 0;
+        return crvUsdProceeds - funding.settlementAmount;
+    }
+
+    function onFlashLoan(address initiator, address token, uint256 amount, uint256 fee, bytes calldata data) external override returns (bytes32) {
+        _requireActiveCallback();
+
+        CallbackData memory callbackData = abi.decode(data, (CallbackData));
+        require(callbackData.routeId == ROUTE_CRVUSD_TO_CRVUSD || callbackData.routeId == ROUTE_CRVUSD_TO_FRXUSD, "invalid callback route");
+        (address expectedAsset, address expectedLender,) = _routeConfiguration(callbackData.routeId);
+        require(msg.sender == expectedLender, "invalid callback caller");
+        require(initiator == address(this), "invalid initiator");
+        require(token == expectedAsset, "invalid token");
+        require(callbackData.loanAmount == amount, "invalid callback amount");
+        _consumeCallback(data);
+        _handleFlashCallback(callbackData, fee);
+        return FLASH_CALLBACK_SUCCESS;
+    }
+
+    function onMorphoFlashLoan(uint256 assets, bytes calldata data) external override {
+        _requireActiveCallback();
+
+        CallbackData memory callbackData = abi.decode(data, (CallbackData));
+        require(callbackData.routeId == ROUTE_USDC_TO_FRXUSD, "invalid callback route");
+        (, address expectedLender,) = _routeConfiguration(callbackData.routeId);
+        require(msg.sender == expectedLender, "invalid callback caller");
+        require(callbackData.loanAmount == assets, "invalid callback amount");
+        _consumeCallback(data);
+        _handleFlashCallback(callbackData, 0);
+    }
+
+    function _handleFlashCallback(CallbackData memory data, uint256 flashFee) internal {
+        require(data.loanAmount != 0, "invalid loan amount");
+        require(data.minProfit != 0, "invalid min profit");
+
+        IResupplyPair pair = IResupplyPair(data.pair);
+        (address loanAsset,, address pairUnderlying) = _routeConfiguration(data.routeId);
+        require(pair.underlying() == pairUnderlying, "incompatible pair");
+
+        uint256 reusdOut = _acquireReusd(data.routeId, data.loanAmount, data.minReusdFromSwap);
+        require(reusdOut >= data.minReusdFromSwap, "insufficient reusd");
+        require(reusdOut >= pair.minimumRedemption(), "redeem below min");
+
+        uint256 underlyingOut = IRedemptionHandler(_redemptionHandler()).redeemFromPair(data.pair, reusdOut, data.maxFeePct, address(this), true);
+
+        uint256 crvProceeds;
+        if (data.routeId == ROUTE_CRVUSD_TO_CRVUSD) {
+            crvProceeds = underlyingOut;
+        } else if (data.routeId == ROUTE_CRVUSD_TO_FRXUSD) {
+            crvProceeds = _swapFrxToCrv(underlyingOut);
         } else {
-            IFraxLoan(frxUsdFlashLender).getFraxloan(loanAsset, flashAmount, data);
-        }
-    }
-
-    /// @notice Simulates profitability across all pairs for a flash amount.
-    /// @param flashAmount Amount to flash borrow for simulation.
-    /// @return bestPair Pair with the highest expected profit.
-    /// @return profit Expected profit for the best pair.
-    /// @return redeemAmount Expected reUSD redeem amount for the best pair.
-    function isProfitable(uint256 flashAmount)
-        public
-        view
-        returns (address bestPair, uint256 profit, uint256 redeemAmount)
-    {
-        if (flashAmount == 0) {
-            return (address(0), 0, 0);
-        }
-        uint256 maxCrvFlash = IERC3156FlashLender(crvUsdFlashLender).maxFlashLoan(crvUsd);
-        bool crvAllowed = flashAmount <= maxCrvFlash;
-        bool frxAllowed = IERC20(frxUsd).balanceOf(frxUsdFlashLender) >= flashAmount;
-
-        address[] memory pairs = IResupplyRegistry(registry).getAllPairAddresses();
-        uint256 length = pairs.length;
-        address handler = _redemptionHandler();
-
-        for (uint256 i = 0; i < length; i++) {
-            address pair = pairs[i];
-            address underlyingAsset = IResupplyPair(pair).underlying();
-            address loanAsset = underlyingAsset;
-            if (underlyingAsset == crvUsd) {
-                if (!crvAllowed) continue;
-            } else if (underlyingAsset == frxUsd) {
-                if (frxAllowed) {
-                    loanAsset = frxUsd;
-                } else if (crvAllowed) {
-                    loanAsset = crvUsd;
-                } else {
-                    continue;
-                }
-            } else {
-                continue;
-            }
-
-            uint256 maxRedeemable = IRedemptionHandler(handler).getMaxRedeemableDebt(pair);
-            if (maxRedeemable == 0) continue;
-
-            uint256 reusdOut;
-            if (underlyingAsset == frxUsd) {
-                uint256 frxAmount = flashAmount;
-                if (loanAsset == crvUsd) {
-                    frxAmount = ICurveExchange(crvUsdFrxUsdPool).get_dy(
-                        crvUsdIndexFrxPool,
-                        frxUsdIndexFrxPool,
-                        flashAmount
-                    );
-                }
-                uint256 sfrxOut = ICurveExchange(frxusdSfrxusdPool).get_dy(
-                    frxusdIndexFraxPool,
-                    sfrxusdIndexFraxPool,
-                    frxAmount
-                );
-                reusdOut = ICurveExchange(reusdSfrxPool).get_dy(
-                    sfrxIndex,
-                    reusdIndexSfrx,
-                    sfrxOut
-                );
-            } else {
-                (address pool, address vault, int128 vaultIndex, int128 reusdIndex) = _poolConfig(underlyingAsset);
-                uint256 shares = IERC4626(vault).previewDeposit(flashAmount);
-                reusdOut = ICurveExchange(pool).get_dy(vaultIndex, reusdIndex, shares);
-            }
-            if (reusdOut == 0) continue;
-            if (reusdOut > maxRedeemable) continue;
-            if (reusdOut < IResupplyPair(pair).minimumRedemption()) continue;
-
-            IERC4626 collateralVault = IERC4626(IResupplyPair(pair).collateral());
-            uint256 requiredShares = collateralVault.convertToShares(reusdOut);
-            if (requiredShares > collateralVault.maxRedeem(pair)) continue;
-
-            (uint256 expectedUnderlying,,) = IRedemptionHandler(handler).previewRedeem(pair, reusdOut);
-            if (expectedUnderlying == 0) continue;
-
-            uint256 grossUnderlying = expectedUnderlying;
-            if (underlyingAsset == frxUsd && loanAsset == crvUsd) {
-                grossUnderlying = ICurveExchange(crvUsdFrxUsdPool).get_dy(
-                    frxUsdIndexFrxPool,
-                    crvUsdIndexFrxPool,
-                    expectedUnderlying
-                );
-            }
-
-            uint256 feeEstimate = _flashFeeEstimate(loanAsset, flashAmount);
-            if (grossUnderlying <= flashAmount + feeEstimate) continue;
-            uint256 candidateProfit = grossUnderlying - flashAmount - feeEstimate;
-            if (candidateProfit > 0) {
-                if (
-                    candidateProfit > profit ||
-                    (candidateProfit == profit && (redeemAmount == 0 || reusdOut < redeemAmount))
-                ) {
-                    profit = candidateProfit;
-                    bestPair = pair;
-                    redeemAmount = reusdOut;
-                }
-            }
-        }
-    }
-
-    function onFlashLoan(
-        address initiator,
-        address token,
-        uint256 amount,
-        uint256 fee,
-        bytes calldata data
-    ) external override returns (bytes32) {
-        require(msg.sender == crvUsdFlashLender, "invalid callback caller");
-        require(initiator == address(this), "invalid callback caller");
-        require(token == crvUsd, "invalid token");
-        _handleFlashCallback(token, amount, fee, data);
-        return FLASH_CALLBACK_SUCCESS;
-    }
-
-    function onFraxLoan(address asset, uint256 amount, bytes calldata data) external override {
-        require(msg.sender == frxUsdFlashLender, "invalid callback caller");
-        require(asset == frxUsd, "invalid token");
-        uint256 fee = _fraxFee(amount);
-        _handleFlashCallback(asset, amount, fee, data);
-    }
-
-    function _handleFlashCallback(address asset, uint256 amount, uint256 fee, bytes calldata data) internal {
-        (
-            address caller,
-            address pair,
-            address assetExpected,
-            address loanAsset,
-            uint256 amountExpected,
-            uint256 minReusdFromSwap,
-            uint256 minProfit,
-            uint256 maxFeePct
-        ) = abi.decode(data, (address, address, address, address, uint256, uint256, uint256, uint256));
-        require(asset == loanAsset && amount == amountExpected, "invalid callback data");
-
-        uint256 reusdOut;
-        uint256 swapInputAmount = amount;
-        if (loanAsset == crvUsd && assetExpected == frxUsd) {
-            swapInputAmount = ICurveExchange(crvUsdFrxUsdPool).exchange(
-                crvUsdIndexFrxPool,
-                frxUsdIndexFrxPool,
-                amount,
-                0,
-                address(this)
-            );
-        }
-
-        if (assetExpected == crvUsd) {
-            (address pool, address vault, int128 vaultIndex, int128 reusdIndex) = _poolConfig(assetExpected);
-            uint256 shares = IERC4626(vault).deposit(swapInputAmount, address(this));
-            reusdOut = ICurveExchange(pool).exchange(
-                vaultIndex,
-                reusdIndex,
-                shares,
-                minReusdFromSwap,
-                address(this)
-            );
+            uint256 frxBurned = IERC4626(frxUsdCustodian).withdraw(data.loanAmount, address(this), address(this));
+            require(underlyingOut >= frxBurned, "insufficient frxusd");
+
+            uint256 frxSurplus = underlyingOut - frxBurned;
+            if (frxSurplus != 0) crvProceeds = _swapFrxToCrv(frxSurplus);
+        }
+
+        uint256 profit;
+        if (data.routeId == ROUTE_USDC_TO_FRXUSD) {
+            require(crvProceeds >= data.minProfit, "not profitable");
+            profit = crvProceeds;
         } else {
-            uint256 sfrxOut = ICurveExchange(frxusdSfrxusdPool).exchange(
-                frxusdIndexFraxPool,
-                sfrxusdIndexFraxPool,
-                swapInputAmount,
-                0,
-                address(this)
-            );
-            reusdOut = ICurveExchange(reusdSfrxPool).exchange(
-                sfrxIndex,
-                reusdIndexSfrx,
-                sfrxOut,
-                minReusdFromSwap,
-                address(this)
-            );
-        }
-
-        uint256 redeemAmount;
-        uint256 underlyingFromRedeem;
-        uint256 minRedemption = IResupplyPair(pair).minimumRedemption();
-        address handler = _redemptionHandler();
-        uint256 maxRedeemable = IRedemptionHandler(handler).getMaxRedeemableDebt(pair);
-
-        require(reusdOut >= minRedemption, "redeem below min");
-        require(reusdOut <= maxRedeemable, "redeem exceeds max");
-
-        redeemAmount = reusdOut;
-        underlyingFromRedeem = IRedemptionHandler(handler).redeemFromPair(
-            pair,
-            redeemAmount,
-            maxFeePct,
-            address(this),
-            true
-        );
-        if (loanAsset == crvUsd && assetExpected == frxUsd) {
-            underlyingFromRedeem = ICurveExchange(crvUsdFrxUsdPool).exchange(
-                frxUsdIndexFrxPool,
-                crvUsdIndexFrxPool,
-                underlyingFromRedeem,
-                0,
-                address(this)
-            );
-        }
-
-        uint256 totalOwed = amount + fee;
-        uint256 balance = IERC20(asset).balanceOf(address(this));
-        require(balance >= totalOwed + minProfit, "not profitable");
-
-        if (asset == crvUsd) {
-            // crvUSD flash lender expects push repayment (balance delta), not allowance pull.
-            IERC20(asset).safeTransfer(crvUsdFlashLender, totalOwed);
+            uint256 totalOwed = data.loanAmount + flashFee;
+            require(crvProceeds >= totalOwed + data.minProfit, "not profitable");
+            IERC20(crvUsd).safeTransfer(crvUsdFlashLender, totalOwed);
+            profit = crvProceeds - totalOwed;
+        }
+
+        IERC20(crvUsd).safeTransfer(treasury, profit);
+        emit RedemptionExecuted(data.caller, data.pair, data.routeId, loanAsset, data.loanAmount, reusdOut, profit);
+    }
+
+    function _requireActiveCallback() internal view {
+        require(_reentrancyGuardEntered() && activeCallbackHash != bytes32(0), "inactive callback");
+    }
+
+    function _consumeCallback(bytes calldata data) internal {
+        require(keccak256(data) == activeCallbackHash, "invalid callback data");
+        activeCallbackHash = bytes32(0);
+    }
+
+    function _quoteAcquisition(uint8 routeId, uint256 amount) internal view returns (uint256) {
+        if (routeId == ROUTE_CRVUSD_TO_CRVUSD) {
+            uint256 shares = IERC4626(sCrvUsd).previewDeposit(amount);
+            if (shares == 0) return 0;
+            return ICurveExchange(reusdScrvPool).get_dy(scrvIndex, reusdIndexScrv, shares);
+        }
+
+        uint256 frxAmount;
+        if (routeId == ROUTE_CRVUSD_TO_FRXUSD) {
+            frxAmount = ICurveExchange(crvUsdFrxUsdPool).get_dy(crvUsdIndexFrxPool, frxUsdIndexFrxPool, amount);
+        } else if (routeId == ROUTE_USDC_TO_FRXUSD) {
+            frxAmount = IERC4626(frxUsdCustodian).previewDeposit(amount);
         } else {
-            IERC20(asset).safeTransfer(frxUsdFlashLender, totalOwed);
-        }
-
-        uint256 profit = balance - totalOwed;
-        if (profit > 0) {
-            IERC20(asset).safeTransfer(treasury, profit);
-        }
-
-        emit RedemptionExecuted(
-            caller,
-            pair,
-            loanAsset,
-            amount,
-            redeemAmount,
-            profit
-        );
+            revert("unsupported route");
+        }
+        if (frxAmount == 0) return 0;
+
+        uint256 sfrxOut = ICurveExchange(frxusdSfrxusdPool).get_dy(frxusdIndexFraxPool, sfrxusdIndexFraxPool, frxAmount);
+        if (sfrxOut == 0) return 0;
+        return ICurveExchange(reusdSfrxPool).get_dy(sfrxIndex, reusdIndexSfrx, sfrxOut);
+    }
+
+    function _acquireReusd(uint8 routeId, uint256 amount, uint256 minReusdFromSwap) internal returns (uint256) {
+        if (routeId == ROUTE_CRVUSD_TO_CRVUSD) {
+            uint256 shares = IERC4626(sCrvUsd).deposit(amount, address(this));
+            return ICurveExchange(reusdScrvPool).exchange(scrvIndex, reusdIndexScrv, shares, minReusdFromSwap, address(this));
+        }
+
+        uint256 frxAmount;
+        if (routeId == ROUTE_CRVUSD_TO_FRXUSD) {
+            frxAmount = ICurveExchange(crvUsdFrxUsdPool).exchange(crvUsdIndexFrxPool, frxUsdIndexFrxPool, amount, 0, address(this));
+        } else if (routeId == ROUTE_USDC_TO_FRXUSD) {
+            frxAmount = IERC4626(frxUsdCustodian).deposit(amount, address(this));
+        } else {
+            revert("unsupported route");
+        }
+
+        uint256 sfrxOut = ICurveExchange(frxusdSfrxusdPool).exchange(frxusdIndexFraxPool, sfrxusdIndexFraxPool, frxAmount, 0, address(this));
+        return ICurveExchange(reusdSfrxPool).exchange(sfrxIndex, reusdIndexSfrx, sfrxOut, minReusdFromSwap, address(this));
+    }
+
+    function _swapFrxToCrv(uint256 amount) internal returns (uint256) {
+        return ICurveExchange(crvUsdFrxUsdPool).exchange(frxUsdIndexFrxPool, crvUsdIndexFrxPool, amount, 0, address(this));
+    }
+
+    function _loanAsset(uint8 routeId) internal pure returns (address) {
+        if (routeId == ROUTE_CRVUSD_TO_CRVUSD || routeId == ROUTE_CRVUSD_TO_FRXUSD) {
+            return crvUsd;
+        }
+        if (routeId == ROUTE_USDC_TO_FRXUSD) return usdc;
+        revert("unsupported route");
+    }
+
+    function _routeConfiguration(uint8 routeId) internal pure returns (address loanAsset, address lender, address pairUnderlying) {
+        if (routeId == ROUTE_CRVUSD_TO_CRVUSD) {
+            return (crvUsd, crvUsdFlashLender, crvUsd);
+        }
+        if (routeId == ROUTE_CRVUSD_TO_FRXUSD) {
+            return (crvUsd, crvUsdFlashLender, frxUsd);
+        }
+        if (routeId == ROUTE_USDC_TO_FRXUSD) {
+            return (usdc, morpho, frxUsd);
+        }
+        revert("unsupported route");
     }
 
     function sweep(address token, address to, uint256 amount) external onlyOwnerOrManager {
@@ -389,58 +444,33 @@
         emit Swept(token, to, amount);
     }
 
-    function _flashFeeEstimate(address flashAsset, uint256 flashAmount) internal view returns (uint256) {
-        if (flashAsset == crvUsd) {
-            return IERC3156FlashLender(crvUsdFlashLender).flashFee(flashAsset, flashAmount);
-        }
-
-        if (IFraxLoan(frxUsdFlashLender).isExempt(address(this))) return 0;
-        return IFraxLoan(frxUsdFlashLender).calcFee(flashAmount);
-    }
-
-    function _fraxFee(uint256 flashAmount) internal view returns (uint256) {
-        if (IFraxLoan(frxUsdFlashLender).isExempt(address(this))) return 0;
-        return IFraxLoan(frxUsdFlashLender).calcFee(flashAmount);
-    }
-
-    function _poolConfig(address flashAsset)
-        internal
-        view
-        returns (address pool, address vault, int128 vaultIndex, int128 reusdIndex)
-    {
-        if (flashAsset == crvUsd) {
-            return (reusdScrvPool, sCrvUsd, scrvIndex, reusdIndexScrv);
-        }
-        if (flashAsset == frxUsd) {
-            return (reusdSfrxPool, sFrxUsd, sfrxIndex, reusdIndexSfrx);
-        }
-        require(false, "invalid flash asset");
-    }
-
     function _redemptionHandler() internal view returns (address) {
         return IResupplyRegistry(registry).redemptionHandler();
     }
 
     // Approve current RH. Useful if address changes.
-    function approveRH() public {
+    function approveRH() public onlyOwnerOrManager {
         IERC20(reusd).forceApprove(_redemptionHandler(), type(uint256).max);
     }
 
-    function _setApprovals() internal {
-        IERC20(crvUsd).forceApprove(sCrvUsd, type(uint256).max);
-        IERC20(sCrvUsd).forceApprove(reusdScrvPool, type(uint256).max);
-        IERC20(reusd).forceApprove(reusdScrvPool, type(uint256).max);
-
-        IERC20(frxUsd).forceApprove(frxusdSfrxusdPool, type(uint256).max);
-        IERC20(sFrxUsd).forceApprove(reusdSfrxPool, type(uint256).max);
-        IERC20(reusd).forceApprove(reusdSfrxPool, type(uint256).max);
-        IERC20(sFrxUsd).forceApprove(frxusdSfrxusdPool, type(uint256).max);
-        IERC20(crvUsd).forceApprove(crvUsdFrxUsdPool, type(uint256).max);
-        IERC20(frxUsd).forceApprove(crvUsdFrxUsdPool, type(uint256).max);
-        // approve current RH
-        approveRH();
-    }
-
+    function _setApprovals(uint256 amount) internal {
+        IERC20(crvUsd).forceApprove(sCrvUsd, amount);
+        IERC20(sCrvUsd).forceApprove(reusdScrvPool, amount);
+        IERC20(reusd).forceApprove(reusdScrvPool, amount);
+
+        IERC20(frxUsd).forceApprove(frxusdSfrxusdPool, amount);
+        IERC20(sFrxUsd).forceApprove(reusdSfrxPool, amount);
+        IERC20(reusd).forceApprove(reusdSfrxPool, amount);
+        IERC20(sFrxUsd).forceApprove(frxusdSfrxusdPool, amount);
+        IERC20(crvUsd).forceApprove(crvUsdFrxUsdPool, amount);
+        IERC20(frxUsd).forceApprove(crvUsdFrxUsdPool, amount);
+
+        IERC20(usdc).forceApprove(frxUsdCustodian, amount);
+        IERC20(frxUsd).forceApprove(frxUsdCustodian, amount);
+        IERC20(usdc).forceApprove(morpho, amount);
+
+        IERC20(reusd).forceApprove(_redemptionHandler(), amount);
+    }
 }
 
 
@@ -1075,77 +1105,71 @@
 // SPDX-License-Identifier: MIT
 pragma solidity 0.8.28;
 
-interface IResupplyRegistry {
-    event AddPair(address pairAddress);
-    event OwnershipTransferStarted(address indexed previousOwner, address indexed newOwner);
-    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);
-    event SetDeployer(address deployer, bool _bool);
-    event DefaultSwappersSet(address[] addresses);
-    event EntryUpdated(string indexed key, address indexed addr);
-    event WithdrawTo(address indexed user, uint256 amount);
-
-    // Protected keys
-    function LIQUIDATION_HANDLER() external pure returns (string memory);
-    function FEE_DEPOSIT() external pure returns (string memory);
-    function REDEMPTION_HANDLER() external pure returns (string memory);
-    function INSURANCE_POOL() external pure returns (string memory);
-    function REWARD_HANDLER() external pure returns (string memory);
-    function TREASURY() external pure returns (string memory);
-    function STAKER() external pure returns (string memory);
-    function L2_MANAGER() external pure returns (string memory);
-    function VEST_MANAGER() external pure returns (string memory);
-
-    // Other public functions
-    function token() external view returns (address);
-    function govToken() external view returns (address);
-    function getAddress(string memory key) external view returns (address);
-    function getAllKeys() external view returns (string[] memory);
-    function getAllAddresses() external view returns (address[] memory);
-    function getProtectedKeys() external pure returns (string[] memory);
-    function keyExists(string memory) external view returns (bool);
-    function hashToKey(bytes32) external view returns (string memory);
-    function setAddress(string memory key, address addr) external;
-    function acceptOwnership() external;
-    function addPair(address _pairAddress) external;
-    function registeredPairs(uint256) external view returns (address);
-    function pairsByName(string memory) external view returns (address);
-    function registeredPairsLength() external view returns (uint256);
-    function getAllPairAddresses() external view returns (address[] memory _deployedPairsArray);
-    function defaultSwappers(uint256 _index) external view returns (address);
-    function owner() external view returns (address);
-    function pendingOwner() external view returns (address);
-    function renounceOwnership() external;
-    function transferOwnership(address newOwner) external;
-    function claimFees(address _pair) external;
-    function claimRewards(address _pair) external;
-    function claimInsuranceRewards() external;
-    function withdrawTo(address _asset, uint256 _amount, address _to) external;
-    function mint(address receiver, uint256 amount) external;
-    function burn(address target, uint256 amount) external;
-    function liquidationHandler() external view returns(address);
-    function feeDeposit() external view returns(address);
-    function redemptionHandler() external view returns(address);
-    function rewardHandler() external view returns(address);
-    function insurancePool() external view returns(address);
-    function setRewardClaimer(address _newAddress) external;
-    function setRedemptionHandler(address _newAddress) external;
-    function setFeeDeposit(address _newAddress) external;
-    function setLiquidationHandler(address _newAddress) external;
-    function setInsurancePool(address _newAddress) external;
-    function setStaker(address _newAddress) external;
-    function setTreasury(address _newAddress) external;
-    function staker() external view returns(address);
-    function treasury() external view returns(address);
-    function l2manager() external view returns(address);
-    function setRewardHandler(address _newAddress) external;
-    function setVestManager(address _newAddress) external;
-    function setDefaultSwappers(address[] memory _swappers) external;
-    function collateralId(address _collateral) external view returns(uint256);
-    function core() external view returns(address);
-
-    error NameMustBeUnique();
-    error ProtectedKey(string key);
-}
+interface IFrxUsd {
+    function isPaused() external view returns (bool);
+    function minters(address account) external view returns (bool);
+}
+
+
+// SPDX-License-Identifier: MIT
+pragma solidity 0.8.28;
+
+interface IMorpho {
+    function flashLoan(address token, uint256 assets, bytes calldata data) external;
+}
+
+interface IMorphoFlashLoanCallback {
+    function onMorphoFlashLoan(uint256 assets, bytes calldata data) external;
+}
+
+
+// SPDX-License-Identifier: MIT
+pragma solidity 0.8.28;
+
+interface IRedemptionHandler {
+    event GuardSettingsUpdated(bool guardEnabled, uint256 priceThreshold);
+
+    function baseRedemptionFee() external view returns(uint256);
+    function ratingData(address _pair) external view returns(uint64 _timestamp, uint192 _usage);
+    function totalWeight() external view returns(uint256);
+    function getRedemptionFeePct(address _pair, uint256 _amount) external view returns(uint256);
+    function redeemFromPair (
+        address _pair,
+        uint256 _amount,
+        uint256 _maxFeePct,
+        address _receiver,
+        bool _redeemToUnderlying
+    ) external returns(uint256);
+    function underlyingOracle() external view returns(address);
+
+    function previewRedeem(address _pair, uint256 _amount) external view returns(uint256 _returnedUnderlying, uint256 _returnedCollateral, uint256 _fee);
+    function getMaxRedeemableDebt(address _pair) external view returns (uint256);
+
+    function setWeightLimit(uint256 _weightLimit) external;
+    function setUnderlyingOracle(address _oracle) external;
+    function setOverusageInfo(uint256 _rate, uint256 _start, uint256 _end) external;
+    function setDiscountInfo(uint256 _rate, uint256 _maxUsage, uint256 _maxDiscount) external;
+    function setBaseRedemptionFee(uint256 _fee) external;
+    function updateGuardSettings(bool _guardEnabled, uint256 _permissionlessPriceThreshold) external;
+    function permissionlessPriceThreshold() external view returns (uint256);
+    function guardEnabled() external view returns (bool);
+    function overWeight() external view returns(uint256);
+    function overusageStart() external view returns(uint256);
+    function overusageMax() external view returns(uint256);
+    function overusageRate() external view returns(uint256);
+}
+
+
+// SPDX-License-Identifier: MIT
+pragma solidity 0.8.28;
+
+/// @notice Narrow keeper-facing ABI for redemption discovery and execution.
+interface IRedemptionOperatorKeeper {
+    function isProfitable(uint256 notionalWad) external view returns (address bestPair, uint256 expectedProfit, uint256 redeemAmount, uint8 routeId, address loanAsset, uint256 loanAmount);
+
+    function executeRedemption(address bestPair, uint8 routeId, uint256 loanAmount, uint256 minReusdFromSwap, uint256 minProfit, uint256 maxFeePct) external;
+}
+
 
 pragma solidity 0.8.28;
 
@@ -1296,52 +1320,77 @@
 // SPDX-License-Identifier: MIT
 pragma solidity 0.8.28;
 
-interface IRedemptionHandler {
-    function baseRedemptionFee() external view returns(uint256);
-    function ratingData(address _pair) external view returns(uint64 _timestamp, uint192 _usage);
-    function totalWeight() external view returns(uint256);
-    function getRedemptionFeePct(address _pair, uint256 _amount) external view returns(uint256);
-    function redeemFromPair (
-        address _pair,
-        uint256 _amount,
-        uint256 _maxFeePct,
-        address _receiver,
-        bool _redeemToUnderlying
-    ) external returns(uint256);
-
-    function previewRedeem(address _pair, uint256 _amount) external view returns(uint256 _returnedUnderlying, uint256 _returnedCollateral, uint256 _fee);
-    function getMaxRedeemableDebt(address _pair) external view returns (uint256);
-
-    function setWeightLimit(uint256 _weightLimit) external;
-    function setUnderlyingOracle(address _oracle) external;
-    function setOverusageInfo(uint256 _rate, uint256 _start, uint256 _end) external;
-    function setDiscountInfo(uint256 _rate, uint256 _maxUsage, uint256 _maxDiscount) external;
-    function setBaseRedemptionFee(uint256 _fee) external;
-    function updateGuardSettings(bool _guardEnabled, uint256 _permissionlessPriceThreshold) external;
-    function overWeight() external view returns(uint256);
-    function overusageStart() external view returns(uint256);
-    function overusageMax() external view returns(uint256);
-    function overusageRate() external view returns(uint256);
-}
-
-
-// SPDX-License-Identifier: MIT
-pragma solidity 0.8.28;
-
-interface IFraxLoan {
-    function getFraxloan(address asset, uint256 amount, bytes calldata data) external;
-    function calcFee(uint256 amount) external view returns (uint256);
-    function isExempt(address user) external view returns (bool);
-    function onlyWhitelist() external view returns (bool);
-    function whitelistSetter() external view returns (address);
-    function timelockAddress() external view returns (address);
-    function setExempt(address user, bool value) external;
-}
-
-interface IFraxLoanCallback {
-    function onFraxLoan(address asset, uint256 amount, bytes calldata data) external;
-}
-
+interface IResupplyRegistry {
+    event AddPair(address pairAddress);
+    event OwnershipTransferStarted(address indexed previousOwner, address indexed newOwner);
+    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);
+    event SetDeployer(address deployer, bool _bool);
+    event DefaultSwappersSet(address[] addresses);
+    event EntryUpdated(string indexed key, address indexed addr);
+    event WithdrawTo(address indexed user, uint256 amount);
+
+    // Protected keys
+    function LIQUIDATION_HANDLER() external pure returns (string memory);
+    function FEE_DEPOSIT() external pure returns (string memory);
+    function REDEMPTION_HANDLER() external pure returns (string memory);
+    function INSURANCE_POOL() external pure returns (string memory);
+    function REWARD_HANDLER() external pure returns (string memory);
+    function TREASURY() external pure returns (string memory);
+    function STAKER() external pure returns (string memory);
+    function L2_MANAGER() external pure returns (string memory);
+    function VEST_MANAGER() external pure returns (string memory);
+
+    // Other public functions
+    function token() external view returns (address);
+    function govToken() external view returns (address);
+    function getAddress(string memory key) external view returns (address);
+    function getAllKeys() external view returns (string[] memory);
+    function getAllAddresses() external view returns (address[] memory);
+    function getProtectedKeys() external pure returns (string[] memory);
+    function keyExists(string memory) external view returns (bool);
+    function hashToKey(bytes32) external view returns (string memory);
+    function setAddress(string memory key, address addr) external;
+    function acceptOwnership() external;
+    function addPair(address _pairAddress) external;
+    function registeredPairs(uint256) external view returns (address);
+    function pairsByName(string memory) external view returns (address);
+    function registeredPairsLength() external view returns (uint256);
+    function getAllPairAddresses() external view returns (address[] memory _deployedPairsArray);
+    function defaultSwappers(uint256 _index) external view returns (address);
+    function owner() external view returns (address);
+    function pendingOwner() external view returns (address);
+    function renounceOwnership() external;
+    function transferOwnership(address newOwner) external;
+    function claimFees(address _pair) external;
+    function claimRewards(address _pair) external;
+    function claimInsuranceRewards() external;
+    function withdrawTo(address _asset, uint256 _amount, address _to) external;
+    function mint(address receiver, uint256 amount) external;
+    function burn(address target, uint256 amount) external;
+    function liquidationHandler() external view returns(address);
+    function feeDeposit() external view returns(address);
+    function redemptionHandler() external view returns(address);
+    function rewardHandler() external view returns(address);
+    function insurancePool() external view returns(address);
+    function setRewardClaimer(address _newAddress) external;
+    function setRedemptionHandler(address _newAddress) external;
+    function setFeeDeposit(address _newAddress) external;
+    function setLiquidationHandler(address _newAddress) external;
+    function setInsurancePool(address _newAddress) external;
+    function setStaker(address _newAddress) external;
+    function setTreasury(address _newAddress) external;
+    function staker() external view returns(address);
+    function treasury() external view returns(address);
+    function l2manager() external view returns(address);
+    function setRewardHandler(address _newAddress) external;
+    function setVestManager(address _newAddress) external;
+    function setDefaultSwappers(address[] memory _swappers) external;
+    function collateralId(address _collateral) external view returns(uint256);
+    function core() external view returns(address);
+
+    error NameMustBeUnique();
+    error ProtectedKey(string key);
+}
 
 // SPDX-License-Identifier: MIT
 pragma solidity 0.8.28;
> ```

> </details>

> <details>
> <summary>📝 Source diff — upgrade #3 (<code>0x127a...8D2b</code> → <code>0x6B7C...d8a4</code>): +41/-2 lines</summary>

> ```diff
--- old_impl
+++ new_impl
@@ -6,6 +6,7 @@
 import { SafeERC20 } from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
 import { IERC3156FlashBorrower } from "@openzeppelin/contracts/interfaces/IERC3156FlashBorrower.sol";
 import { IERC3156FlashLender } from "@openzeppelin/contracts/interfaces/IERC3156FlashLender.sol";
+import { IConvexStaking } from "src/interfaces/convex/IConvexStaking.sol";
 import { ICurveExchange } from "src/interfaces/curve/ICurveExchange.sol";
 import { IERC4626 } from "src/interfaces/IERC4626.sol";
 import { IFrxUsd } from "src/interfaces/frax/IFrxUsd.sol";
@@ -76,6 +77,7 @@
     address public constant sCrvUsd = 0x0655977FEb2f289A4aB78af67BAB0d17aAb84367;
     address public constant sFrxUsd = 0xcf62F905562626CfcDD2261162a51fd02Fc9c5b6;
     address public constant crvUsdFlashLender = 0x26dE7861e213A5351F6ED767d00e0839930e9eE1;
+    address public constant convexBooster = 0xF403C135812408BFbE8713b5A23a04b3D48AAE31;
     address public constant morpho = 0xBBBBBbbBBb9cC5e90e3b3Af64bdAF62C37EEFFCb;
     address public constant frxUsdCustodian = 0x4F95C5bA0C7c69FB2f9340E190cCeE890B3bd87c;
     address public constant reusdScrvPool = 0xc522A6606BBA746d7960404F22a3DB936B6F4F50;
@@ -236,9 +238,18 @@
         RedemptionQuote memory redemption = _previewRedemption(pairAddress, handler, funding, minimumRedemption);
         if (!redemption.available) return best;
 
-        uint256 maxCollateralRedeem = IERC4626(pair.collateral()).maxRedeem(pairAddress);
-        if (redemption.collateralShares > maxCollateralRedeem) return best;
+        if (redemption.collateralShares > _maxRedeemableCollateral(pairAddress, pair)) return best;
         return _score(best, pairAddress, funding, redemption.underlyingAmount);
+    }
+
+    function _maxRedeemableCollateral(address pairAddress, IResupplyPair pair) internal view returns (uint256) {
+        uint256 pid = pair.convexPid();
+        if (pid == 0) return IERC4626(pair.collateral()).maxRedeem(pairAddress);
+
+        (,, address gauge,,,) = IConvexStaking(convexBooster).poolInfo(pid);
+        uint256 maxRedeem = IERC4626(pair.collateral()).maxRedeem(gauge);
+        uint256 totalCollateral = pair.totalCollateral();
+        return totalCollateral < maxRedeem ? totalCollateral : maxRedeem;
     }
 
     function _scoreFrxUsdPair(BestQuote memory best, address pairAddress, IResupplyPair pair, address handler, FundingQuotes memory funding) internal view returns (BestQuote memory) {
@@ -1016,6 +1027,34 @@
         uint256 amount,
         bytes calldata data
     ) external returns (bool);
+}
+
+
+// SPDX-License-Identifier: MIT
+pragma solidity 0.8.28;
+
+interface IConvexStaking {
+    function poolInfo(uint256 _pid) external view returns(
+        address lptoken,
+        address token,
+        address gauge,
+        address crvRewards,
+        address stash,
+        bool shutdown
+    );
+    function deposit(uint256 _pid, uint256 _amount, bool _stake) external returns(bool);
+    function depositAll(uint256 _pid, bool _stake) external returns(bool);
+    function withdrawAndUnwrap(uint256 amount, bool claim) external returns(bool);
+    function withdrawAllAndUnwrap(bool claim) external;
+    function getReward() external returns(bool);
+    function getReward(address _account, bool _claimExtras) external returns(bool);
+    function totalSupply() external view returns (uint256);
+    function extraRewardsLength() external view returns (uint256);
+    function extraRewards(uint256 _rid) external view returns (address _rewardContract);
+    function rewardToken() external view returns (address _rewardToken);
+    function token() external view returns (address _token);
+    function balanceOf(address account) external view returns (uint256);
+    function poolLength() external view returns (uint256);
 }
 
 
> ```

> </details>

> > 💰 **Inherited supply authority** — holds `redemptionOperator (Core-owned)` on **Core**, upstream of `owner()` on **Stablecoin**. Access controls on this contract gate root token supply.

### > 🔴 `upgradeability (UUPS)`

> > ⚠️ **CRITICAL** — Upgradeability allows arbitrary code replacement. Must be behind both a Multisig AND a Timelock.

> **Privileged write functions:**  
> **Capabilities:** ⬆️ **UPGRADE**
> - `upgradeTo(address)` — Upgrade proxy implementation to a new address `[UPGRADE]`
> - `upgradeToAndCall(address,bytes)` — Upgrade proxy implementation and call an initializer `[UPGRADE]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | ⚠️ UNKNOWN | — | 🔴 CRITICAL | — | — | Upgrade controller unresolved |

---
<a id="c-0x5eeb063d0abefbbc78f576e28d762a16b637a025"></a>
## > RedemptionHandler `0x5eeB063d0abefBBc78F576E28d762a16b637A025`

> *6 roles · 5 members · 7 functions*

> > 💰 **Inherited supply authority** — holds `redemptionHandler` on **ResupplyRegistry**, upstream of `operators` on **Stablecoin**. Access controls on this contract gate root token supply.

> 🔒 **Immutable References:** `core()` → Core

### > 🟠 `owner()`

> **Privileged write functions:**  
> **Capabilities:** ⚙️ **CONFIG** ⏸️ **PAUSE**
> - `setBaseRedemptionFee(uint256 _fee)` — Sets the base redemption fee. This fee is not the effective fee. The effective fee is calculated at time of redemption via ``getRedemptionFeePct``. `[CONFIG]`
> - `setDiscountInfo(uint256 _rate, uint256 _maxUsage, uint256 _maxDiscount)`
> - `setOverusageInfo(uint256 _rate, uint256 _start, uint256 _end)`
> - `setWeightLimit(uint256 _weightLimit)`
> - `setUnderlyingOracle(address _oracle)`
> - `updateGuardSettings(bool _guardEnabled, uint256 _permissionlessPriceThreshold)` `[PAUSE]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xc07e000044F95655c11fda4cD37F70A94d7e0a7d` | [↳ Core](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `redemptionOperator()`

> **Privileged write functions:**  
> **Capabilities:** 💰 **SUPPLY**
> - `redeemFromPair(address _pair, uint256 _amount, uint256 _maxFeePct, address _receiver, bool _redeemToUnderlying)` — Redeem stablecoins for collateral from a pair `[SUPPLY]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x3F7C15d053Ab332D194D0040815E466d34387E40` | [↳ ERC1967Proxy](#c-0x3f7c15d053ab332d194d0040815e466d34387e40) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `registry()`

> **Privileged write functions:**  
> **Capabilities:** 💰 **SUPPLY**
> - `redeemFromPair(address _pair, uint256 _amount, uint256 _maxFeePct, address _receiver, bool _redeemToUnderlying)` — Redeem stablecoins for collateral from a pair `[SUPPLY]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x10101010E0C3171D894B71B3400668aF311e7D94` | [↳ ResupplyRegistry](#c-0x10101010e0c3171d894b71b3400668af311e7d94) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `underlyingOracle()`


> **Members (1):**

> | Address | Name / Type | Granted | Source | Details |
> |---|---|---|---|---|
> | `0x152Ce2e248A86bd11Ca01502fb8feFBec0fbd5EC` | UnderlyingOracle | — | Storage+Events |  |

> #### 🔧 Permissioned Parameters

> **`baseRedemptionFee`** 🔧 **INIT-ONLY** *(set in code/init; setter unused)*

> > This parameter has never been changed since deployment.

> | Field | Value |
> |---|---|
> | Current Value | `10000000000000000 (0.010000e18)` |
> | Setter | `setBaseRedemptionFee(uint256 _fee)` |
> | Gated by | `owner()` |
> | Tags | `CONFIG` |
> | Last changed | — |
> | Changed by | — |
> | Total changes | 0 ❄️ |

> **`guardEnabled`**

> | Field | Value |
> |---|---|
> | Current Value | `True` |
> | Setter | `updateGuardSettings(bool _guardEnabled, uint256 _permissionlessPriceThreshold)` |
> | Gated by | `owner()` |
> | Tags | `PAUSE` |
> | Last changed | 2026-02-21 |
> | Changed by | `0xfC4B...E4c1` |
> | Total changes | 1 |

> **Recent changes:**

> | # | Value | Set By | Date |
> |---|---|---|---|
> | 1 | `True` | `0xfC4B...E4c1` | 2026-02-21 |

> **`maxUsage`**

> | Field | Value |
> |---|---|
> | Current Value | `400000000000000000 (0.400000e18)` |
> | Setter | `setDiscountInfo(uint256 _rate, uint256 _maxUsage, uint256 _maxDiscount)` |
> | Gated by | `owner()` |
> | Tags | — |
> | Last changed | 2026-10-29 |
> | Changed by | `0x005e...3235` |
> | Total changes | 1 |

> **Recent changes:**

> | # | Value | Set By | Date |
> |---|---|---|---|
> | 1 | `248015873015` | `0x005e...3235` | 2026-10-29 |

> **`underlyingOracle`**

> | Field | Value |
> |---|---|
> | Current Value | `0x152Ce2e248A86bd11Ca01502fb8feFBec0fbd5EC` |
> | Setter | `setUnderlyingOracle(address _oracle)` |
> | Gated by | `owner()` |
> | Tags | — |
> | Last changed | 2026-02-11 |
> | Changed by | `0x152C...d5EC` (UnderlyingOracle) |
> | Total changes | 1 |

> **Recent changes:**

> | # | Value | Set By | Date |
> |---|---|---|---|
> | 1 | `0x152Ce2e248A86bd11Ca01502fb8feFBec0fbd5EC` | `0x152C...d5EC` (UnderlyingOracle) | 2026-02-11 |

> #### 💰 Supply Actions

> _Mint / redeem / burn call tracking — last 5 calls per function, total counts preserved._

> **`redeemFromPair`** *(per-asset)* ❄️ **DORMANT** 🔴 **SILENT** *(no event)*

> > 🔴 **Silent setter** — no change event emitted. History reconstructed from calldata (txlist, Safe, Timelock, Governor); pre-governance eras may be missing.

> > This parameter has never been changed since deployment.

> | Field | Value |
> |---|---|
> | Setter | `redeemFromPair(address _pair, uint256 _amount, uint256 _maxFeePct, address _receiver, bool _redeemToUnderlying)` |
> | Gated by | `registry(), redemptionOperator()` |
> | Tags | `SUPPLY` |
> | Last called | — |
> | Called by | — |
> | Total calls | 0 ❄️ |

---
<a id="c-0x88888888c227c36401493ed9f3e3dcc3800b2634"></a>
## > LiquidationHandler `0x88888888c227c36401493Ed9F3e3Dcc3800B2634`

> *4 roles · 3 members · 2 functions*

> > 💰 **Inherited supply authority** — holds `liquidationHandler` on **ResupplyRegistry**, upstream of `operators` on **Stablecoin**. Access controls on this contract gate root token supply.

> 🔒 **Immutable References:** `core()` → Core, `insurancePool()` → reIP (InsurancePool), `registry()` → ResupplyRegistry

### > 🟠 `owner()`

> **Privileged write functions:**  
> **Capabilities:** 💰 **SUPPLY**
> - `setLiquidationIncentive(uint256 _incentive)` — Sets Liquidation incentive
> - `distributeCollateralAndClearDebt(address _collateral)` `[SUPPLY]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xc07e000044F95655c11fda4cD37F70A94d7e0a7d` | [↳ Core](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) | 🟠 HIGH | — | Storage only |  |

> #### 💰 Supply Actions

> _Mint / redeem / burn call tracking — last 5 calls per function, total counts preserved._

> **`distributeCollateralAndClearDebt`** *(per-asset)* ❄️ **DORMANT** 🔴 **SILENT** *(no event)*

> > 🔴 **Silent setter** — no change event emitted. History reconstructed from calldata (txlist, Safe, Timelock, Governor); pre-governance eras may be missing.

> > This parameter has never been changed since deployment.

> | Field | Value |
> |---|---|
> | Setter | `distributeCollateralAndClearDebt(address _collateral)` |
> | Gated by | `owner()` |
> | Tags | `SUPPLY` |
> | Last called | — |
> | Called by | — |
> | Total calls | 0 ❄️ |

---
<a id="c-0x00000000efe883b3304aff71eacf72dbc3e1b577"></a>
## > InsurancePool `0x00000000efe883b3304aFf71eaCf72Dbc3e1b577`

> *5 roles · 6 members · 4 functions*

> > 💰 **Inherited supply authority** — holds `insurancePool` on **ResupplyRegistry**, upstream of `operators` on **Stablecoin**. Access controls on this contract gate root token supply.

> 🔒 **Immutable References:** `emissionsReceiver()` → SimpleReceiver, `registry()` → ResupplyRegistry, `core()` → Core

### > 🟠 `owner()`

> **Privileged write functions:**
> - `setWithdrawTimers(uint256 _withdrawLength, uint256 _withdrawWindow)` — set unlock length and withdraw window
> - `setMinimumHeldAssets(uint256 _minimum)` — set a minimum amount of assets that must be kept from being burned

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xc07e000044F95655c11fda4cD37F70A94d7e0a7d` | [↳ Core](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `reward()`

> **Privileged write functions:**
> - `addExtraReward(address _token)`
> - `invalidateReward(address _token)`

> **Members (3):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x419905009e4656fdC02418C7Df35B1E61Ed5F726` | [↳ RSUP (GovToken)](#c-0x419905009e4656fdc02418c7df35b1e61ed5f726) | 🟠 HIGH | — | Events only |  |
> | `0xCAcd6fd266aF91b8AeD52aCCc382b4e165586E29` | frxUSD (TransparentUpgradeableProxy) | 🟠 HIGH | — | Events only |  |
> | `0xf939E0A03FB07F59A73314E73794Be0E57ac1b4E` | crvUSD (crvUSD Stablecoin) | 🟠 HIGH | — | Events only |  |

> #### 🔧 Permissioned Parameters

> **`MAX_WITHDRAW_DELAY`** 🔒 **IMMUTABLE**

> > 🔒 **Immutable** — declared as a constant in the contract source; cannot be changed without a contract upgrade. Bounds the reachable extreme of any setter that writes a related storage variable.

> | Field | Value |
> |---|---|
> | Current Value | `1209600` |
> | Mutability | 🔒 immutable (constant) |
> | Tags | `IMMUTABLE` |

> **`minimumHeldAssets`** 🔧 **INIT-ONLY** *(set in code/init; setter unused)*

> > This parameter has never been changed since deployment.

> | Field | Value |
> |---|---|
> | Current Value | `10000000000000000000000 (10,000.000000e18)` |
> | Setter | `setMinimumHeldAssets(uint256 _minimum)` |
> | Gated by | `owner()` |
> | Tags | — |
> | Last changed | — |
> | Changed by | — |
> | Total changes | 0 ❄️ |

---
<a id="c-0x3a1e320f289eef2636b6d7aa5c0f9202ee9928e4"></a>
## > ReusdOracle `0x3A1E320f289eeF2636B6D7Aa5C0f9202ee9928e4`

> *7 roles · 7 members · 0 functions*

> > 💰 **Inherited supply authority** — holds `reusdOracle (REUSD_ORACLE registry key)` on **ResupplyRegistry**, upstream of `operators` on **Stablecoin**. Access controls on this contract gate root token supply.

> 🔒 **Immutable References:** `reusd_sfrxusd_pool()` → reusdsfrx (CurveStableSwapNG), `registry()` → ResupplyRegistry, `crvusd_oracle()` → AggregatorStablePrice - aggregator of stablecoin prices for crvUSD, `crvusd()` → crvUSD (crvUSD Stablecoin), `sfrxusd()` → sfrxUSD (TransparentUpgradeableProxy), `scrvusd()` → scrvUSD (Yearn V3 Vault), `reusd_scrvusd_pool()` → reusdscrv (CurveStableSwapNG)

---
<a id="c-0xaaaa0013e2ec451f76816d1e0a02aba596dd9251"></a>
## > PriceWatcher `0xAaaa0013e2ec451F76816d1e0a02ABA596dd9251`

> *4 roles · 3 members · 1 function*

> > 💰 **Inherited supply authority** — holds `priceWatcher (PRICE_WATCHER registry key)` on **ResupplyRegistry**, upstream of `operators` on **Stablecoin**. Access controls on this contract gate root token supply.

> 🔒 **Immutable References:** `core()` → Core, `registry()` → ResupplyRegistry

### > 🟠 `owner()`

> **Privileged write functions:**  
> **Capabilities:** 💰 **SUPPLY**
> - `setOracle()` — The ```setOracle``` function pulls oracle address from registry and sets `[SUPPLY]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xc07e000044F95655c11fda4cD37F70A94d7e0a7d` | [↳ Core](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `oracle()` · 📋 operational


> **Members (1):**

> | Address | Name / Type | Granted | Source | Details |
> |---|---|---|---|---|
> | `0x07Ac1E016D4335FB833666ed5C43846162d2B7e8` | ReusdOracle | — | Storage+Events |  |

> #### 🔧 Permissioned Parameters

> **`UPDATE_INTERVAL`** 🔒 **IMMUTABLE**

> > 🔒 **Immutable** — declared as a constant in the contract source; cannot be changed without a contract upgrade. Bounds the reachable extreme of any setter that writes a related storage variable.

> | Field | Value |
> |---|---|
> | Current Value | `21600` |
> | Mutability | 🔒 immutable (constant) |
> | Tags | `IMMUTABLE` |

> #### 💰 Supply Actions

> _Mint / redeem / burn call tracking — last 5 calls per function, total counts preserved._

> **`setOracle`**

> | Field | Value |
> |---|---|
> | Setter | `setOracle()` |
> | Gated by | `owner()` |
> | Tags | `SUPPLY` |
> | Last called | 2025-08-20 |
> | Called by | `0x07Ac...B7e8` (ReusdOracle) |
> | Total calls | 1 |

> **Recent changes:**

> | # | Value | Set By | Date |
> |---|---|---|---|
> | 1 | `0x07Ac1E016D4335FB833666ed5C43846162d2B7e8` | `0x07Ac...B7e8` (ReusdOracle) | 2025-08-20 |

---
<a id="c-0x22222222e9fe38f6f1fc8c61b25228adb4d8b953"></a>
## > GovStaker `0x22222222E9fE38F6f1FC8C61b25228adB4D8B953`

> *8 roles · 6 members · 7 functions*

> > 💰 **Inherited supply authority** — holds `staker()` on **Voter**, upstream of `owner()` on **Stablecoin**. Access controls on this contract gate root token supply.

> 🔒 **Immutable References:** `stakeToken()` → RSUP (GovToken), `registry()` → ResupplyRegistry, `core()` → Core, `permaStaker()` → PermaStaker

### > 🟠 `escrow()`

> **Privileged write functions:**  
> **Capabilities:** 💰 **SUPPLY**
> - `unstake(address _account, address _receiver)`
> - `migrateStake()` — Migrates a perma staker's stake to a new staking contract Only callable when cooldown epochs are set to 0 `[SUPPLY]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x9B44e63FC1a252861BF6D4150B58f2De84B5c135` | [↳ GovStakerEscrow](#c-0x9b44e63fc1a252861bf6d4150b58f2de84b5c135) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `owner()`

> **Privileged write functions:**  
> **Capabilities:** ⚙️ **CONFIG**
> - `setCooldownEpochs(uint24 _epochs)` — Get the current total system weight Also updates local storage values for total weights. Using
> - `addReward(address _rewardsToken, address _rewardsDistributor, uint256 _rewardsDuration)` — Add a new reward token to the staking contract. May only be called by owner, and can't be set to zero address. Add reward tokens sparingly, as each new one
> - `setRewardsDistributor(address _rewardsToken, address _rewardsDistributor)` — Set rewards distributor address for a given reward token. May only be called by owner, and can't be set to zero address.
> - `setRewardsDuration(address _rewardsToken, uint256 _rewardsDuration)` — Set the duration of our rewards period. May only be called by rewards distributor, and must be done after most recent period ends. `[CONFIG]`
> - `recoverERC20(address _tokenAddress, uint256 _tokenAmount)` — Sweep out tokens accidentally sent here. May only be called by owner. If a pool has multiple tokens to sweep out, call this once for each.

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xc07e000044F95655c11fda4cD37F70A94d7e0a7d` | [↳ Core](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `reward()` · 📋 operational


> **Members (1):**

> | Address | Name / Type | Granted | Source | Details |
> |---|---|---|---|---|
> | `0x57aB1E0003F623289CD798B1824Be09a793e4Bec` | [↳ reUSD (Stablecoin)](#c-0x57ab1e0003f623289cd798b1824be09a793e4bec) | — | Events only |  |

### > 🟠 `rewardsDistributor()` · 📋 operational


> **Members (1):**

> | Address | Name / Type | Granted | Source | Details |
> |---|---|---|---|---|
> | `0x57aB1E0003F623289CD798B1824Be09a793e4Bec` | [↳ reUSD (Stablecoin)](#c-0x57ab1e0003f623289cd798b1824be09a793e4bec) | — | Events only |  |

> #### 🔧 Permissioned Parameters

> **`cooldownEpochs`**

> | Field | Value |
> |---|---|
> | Current Value | `2` |
> | Setter | `setCooldownEpochs(uint24 _epochs)` |
> | Gated by | `owner()` |
> | Tags | — |
> | Last changed | 2025-03-13 |
> | Changed by | `0x1101...A9D4` (EOA) |
> | Total changes | 1 |

> **Recent changes:**

> | # | Value | Set By | Date |
> |---|---|---|---|
> | 1 | `2` | `0x1101...A9D4` (EOA) | 2025-03-13 |
> | 2 | `0` | `constructor` | 2025-03-13 |

> **`getRewardForDuration`** *(per-asset)* ❄️ **DORMANT**

> > This parameter has never been changed since deployment.

> | Field | Value |
> |---|---|
> | Setter | `setRewardsDuration(address _rewardsToken, uint256 _rewardsDuration)` |
> | Gated by | `owner()` |
> | Tags | `CONFIG` |
> | Last changed | — |
> | Changed by | — |
> | Total changes | 0 ❄️ |

> **`MAX_COOLDOWN_DURATION`** 🔒 **IMMUTABLE**

> > 🔒 **Immutable** — declared as a constant in the contract source; cannot be changed without a contract upgrade. Bounds the reachable extreme of any setter that writes a related storage variable.

> | Field | Value |
> |---|---|
> | Current Value | `7776000` |
> | Mutability | 🔒 immutable (constant) |
> | Tags | `IMMUTABLE` |

> #### 💰 Supply Actions

> _Mint / redeem / burn call tracking — last 5 calls per function, total counts preserved._

> **`migrateStake`** ❄️ **DORMANT** 🔴 **SILENT** *(no event)*

> > 🔴 **Silent setter** — no change event emitted. History reconstructed from calldata (txlist, Safe, Timelock, Governor); pre-governance eras may be missing.

> > This parameter has never been changed since deployment.

> | Field | Value |
> |---|---|
> | Setter | `migrateStake()` |
> | Gated by | `escrow()` |
> | Tags | `SUPPLY` |
> | Last called | — |
> | Called by | — |
> | Total calls | 0 ❄️ |

---
<a id="c-0x419905009e4656fdc02418c7df35b1e61ed5f726"></a>
## > GovToken `0x419905009e4656fdC02418C7Df35B1E61Ed5F726`

> *6 roles · 4 members · 11 functions*

> > 💰 **Inherited supply authority** — holds `reward()` on **InsurancePool**, upstream of `operators` on **Stablecoin**, `insurancePool` on **ResupplyRegistry**. Access controls on this contract gate root token supply.

> 🔒 **Immutable References:** `oApp()` → RSUP (GovToken), `token()` → RSUP (GovToken), `core()` → Core

> #### 🌉 LayerZero v2 — Cross-chain Verifier (DVN) Config

> > Endpoint `0x1a44...728c` · 0 peer(s)

> > _No peers configured — OFT surface exists but is dormant._

### > 🟠 `endpoint()`

> **Privileged write functions:**  
> **Capabilities:** 💰 **SUPPLY**
> - `send(SendParam calldata _sendParam, MessagingFee calldata _fee, address _refundAddress)` — Executes the send operation. - nativeFee: The native fee. `[SUPPLY]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x1a44076050125825900e736c501f859c50fE728c` | [↳ EndpointV2](#c-0x1a44076050125825900e736c501f859c50fe728c) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `minter()`

> **Privileged write functions:**  
> **Capabilities:** 💰 **SUPPLY**
> - `mint(address _to, uint256 _amount)` — (auto) Create new tokens, increasing total supply `[SUPPLY]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x33333333df05b0D52edD13D230461E5A0f5a4706` | [↳ EmissionsController](#c-0x33333333df05b0d52edd13d230461e5a0f5a4706) | 🟠 HIGH | — | Storage+Events |  |

### > 🟠 `owner()`

> **Privileged write functions:**  
> **Capabilities:** 💰 **SUPPLY**
> - `setMinter(address _minter)` — (auto) Set the address authorized to mint tokens `[SUPPLY]`
> - `finalizeMinter()`
> - `renounceOwnership()` — Leaves the contract without owner. It will not be possible to call `onlyOwner` functions. Can only be called by the current owner.
> - `transferOwnership(address newOwner)` — Transfers ownership of the contract to a new account (`newOwner`). Can only be called by the current owner.
> - `setMsgInspector(address _msgInspector)` — Sets the message inspector address for the OFT. This is an optional contract that can be used to inspect both 'message' and 'options'.
> - `setEnforcedOptions(EnforcedOptionParam[] calldata _enforcedOptions)` — Sets the enforced options for specific endpoint and message type combinations. Only the owner/admin of the OApp can call this function.
> - `setPreCrime(address _preCrime)` — Sets the preCrime contract address. /
> - `setPeer(uint32 _eid, bytes32 _peer)` — Sets the peer address (OApp instance) for a corresponding endpoint. Only the owner/admin of the OApp can call this function.
> - `setDelegate(address _delegate)` — Sets the delegate address for the OApp. Only the owner/admin of the OApp can call this function.

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xc07e000044F95655c11fda4cD37F70A94d7e0a7d` | [↳ Core](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) | 🟠 HIGH | — | Storage+Events |  |

> #### 🔧 Permissioned Parameters

> **`minter`**

> | Field | Value |
> |---|---|
> | Current Value | `0x33333333df05b0D52edD13D230461E5A0f5a4706` |
> | Setter | `setMinter(address _minter)` |
> | Gated by | `owner()` |
> | Tags | `SUPPLY` |
> | Last changed | 2025-03-13 |
> | Changed by | `0x3333...4706` (EmissionsController) |
> | Total changes | 1 |

> **Recent changes:**

> | # | Value | Set By | Date |
> |---|---|---|---|
> | 1 | `0x33333333df05b0D52edD13D230461E5A0f5a4706` | `0x3333...4706` (EmissionsController) | 2025-03-13 |

> **`msgInspector`** ❄️ **DORMANT**

> > This parameter has never been changed since deployment.

> | Field | Value |
> |---|---|
> | Current Value | `0x0000000000000000000000000000000000000000` |
> | Setter | `setMsgInspector(address _msgInspector)` |
> | Gated by | `owner()` |
> | Tags | — |
> | Last changed | — |
> | Changed by | — |
> | Total changes | 0 ❄️ |

> **`preCrime`** ❄️ **DORMANT**

> > This parameter has never been changed since deployment.

> | Field | Value |
> |---|---|
> | Current Value | `0x0000000000000000000000000000000000000000` |
> | Setter | `setPreCrime(address _preCrime)` |
> | Gated by | `owner()` |
> | Tags | — |
> | Last changed | — |
> | Changed by | — |
> | Total changes | 0 ❄️ |

> #### 💰 Supply Actions

> _Mint / redeem / burn call tracking — last 5 calls per function, total counts preserved._

> **`mint`** *(per-asset)* ❄️ **DORMANT** 🔴 **SILENT** *(no event)*

> > 🔴 **Silent setter** — no change event emitted. History reconstructed from calldata (txlist, Safe, Timelock, Governor); pre-governance eras may be missing.

> > This parameter has never been changed since deployment.

> | Field | Value |
> |---|---|
> | Setter | `mint(address _to, uint256 _amount)` |
> | Gated by | `minter()` |
> | Tags | `SUPPLY` |
> | Last called | — |
> | Called by | — |
> | Total calls | 0 ❄️ |

> **`send`** *(per-asset)* ❄️ **DORMANT** 🔴 **SILENT** *(no event)*

> > 🔴 **Silent setter** — no change event emitted. History reconstructed from calldata (txlist, Safe, Timelock, Governor); pre-governance eras may be missing.

> > This parameter has never been changed since deployment.

> | Field | Value |
> |---|---|
> | Setter | `send(SendParam calldata _sendParam, MessagingFee calldata _fee, address _refundAddress)` |
> | Gated by | `endpoint()` |
> | Tags | `SUPPLY` |
> | Last called | — |
> | Called by | — |
> | Total calls | 0 ❄️ |

---
<a id="c-0x9b44e63fc1a252861bf6d4150b58f2de84b5c135"></a>
## > GovStakerEscrow `0x9B44e63FC1a252861BF6D4150B58f2De84B5c135`

> *0 roles · 0 members · 0 functions*

> > 💰 **Inherited supply authority** — holds `escrow()` on **GovStaker**, upstream of `owner()` on **Stablecoin**. Access controls on this contract gate root token supply.

> _No roles detected._

---
<a id="c-0x33333333df05b0d52edd13d230461e5a0f5a4706"></a>
## > EmissionsController `0x33333333df05b0D52edD13D230461E5A0f5a4706`

> *4 roles · 6 members · 6 functions*

> > 💰 **Inherited supply authority** — holds `minter()` on **GovToken**, upstream of `operators` on **Stablecoin**, `insurancePool` on **ResupplyRegistry**. Access controls on this contract gate root token supply.

> 🔒 **Immutable References:** `govToken()` → RSUP (GovToken), `core()` → Core

### > 🟠 `owner()`

> **Privileged write functions:**  
> **Capabilities:** 💰 **SUPPLY**
> - `setReceiverWeights(uint256[] memory _receiverIds, uint256[] memory _newWeights)` — Sets the weights for receivers / `[SUPPLY]`
> - `registerReceiver(address _receiver)` — Registers a new receiver /
> - `deactivateReceiver(uint256 _id)` — Deactivates a receiver, preventing them from receiving future emissions. All deactivations should be accompanied by a reallocation of its existing weight via setReceiverWeights(). `[SUPPLY]`
> - `activateReceiver(uint256 _id)` — Activates a receiver, allowing them to receive emissions. Receivers are activated when registered, so this is only needed for previously deactivated receivers. `[SUPPLY]`
> - `setEmissionsSchedule(uint256[] memory _rates, uint256 _epochsPer, uint256 _tailRate)` — Sets the emissions schedule and epochs per schedule item Rates must be in reverse order. Last item will be used first. No rate can be greater than the previous rate. `[SUPPLY]`
> - `recoverUnallocated(address _recipient)` — Recovers any unallocated emissions and sends them to the specified recipient Can only be called by the owner (Core contract)

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xc07e000044F95655c11fda4cD37F70A94d7e0a7d` | [↳ Core](#c-0xc07e000044f95655c11fda4cd37f70a94d7e0a7d) | 🟠 HIGH | — | Storage only |  |

### > 🟠 `receiver()` · 📋 operational


> **Members (4):**

> | Address | Name / Type | Granted | Source | Details |
> |---|---|---|---|---|
> | `0x6E7D5dade33f76F480EA38E3c47f870de74906F1` | RetentionReceiver | — | Events only |  |
> | `0x70a1879aEeA28072E321d52427f0aC88603dF61b` | SimpleReceiver | — | Events only |  |
> | `0x8b36aD6A6605745529908C90cCC90F05901155b4` | SimpleReceiver | — | Events only |  |
> | `0xC9a9C21F8740684129d271Ad1007E87E24858c59` | SimpleReceiver | — | Events only |  |

> #### 🔧 Permissioned Parameters

> **`epochsPer`**

> | Field | Value |
> |---|---|
> | Current Value | `52` |
> | Setter | `setEmissionsSchedule(uint256[] memory _rates, uint256 _epochsPer, uint256 _tailRate)` |
> | Gated by | `owner()` |
> | Tags | `SUPPLY` |
> | Last changed | 2025-03-13 |
> | Changed by | `constructor` |
> | Total changes | 1 |

> **Recent changes:**

> | # | Value | Set By | Date |
> |---|---|---|---|
> | 1 | `52` | `constructor` | 2025-03-13 |

> #### 💰 Supply Actions

> _Mint / redeem / burn call tracking — last 5 calls per function, total counts preserved._

> **`activateReceiver`** ❄️ **DORMANT** 🔴 **SILENT** *(no event)*

> > 🔴 **Silent setter** — no change event emitted. History reconstructed from calldata (txlist, Safe, Timelock, Governor); pre-governance eras may be missing.

> > This parameter has never been changed since deployment.

> | Field | Value |
> |---|---|
> | Setter | `activateReceiver(uint256 _id)` |
> | Gated by | `owner()` |
> | Tags | `SUPPLY` |
> | Last called | — |
> | Called by | — |
> | Total calls | 0 ❄️ |

> **`deactivateReceiver`** ❄️ **DORMANT** 🔴 **SILENT** *(no event)*

> > 🔴 **Silent setter** — no change event emitted. History reconstructed from calldata (txlist, Safe, Timelock, Governor); pre-governance eras may be missing.

> > This parameter has never been changed since deployment.

> | Field | Value |
> |---|---|
> | Setter | `deactivateReceiver(uint256 _id)` |
> | Gated by | `owner()` |
> | Tags | `SUPPLY` |
> | Last called | — |
> | Called by | — |
> | Total calls | 0 ❄️ |

> **`setReceiverWeights`**

> | Field | Value |
> |---|---|
> | Setter | `setReceiverWeights(uint256[] memory _receiverIds, uint256[] memory _newWeights)` |
> | Gated by | `owner()` |
> | Tags | `SUPPLY` |
> | Last called | 2026-08-04 |
> | Called by | `0xe5Bc...419f` |
> | Total calls | 3 |

> **Recent changes:**

> | # | Value | Set By | Date |
> |---|---|---|---|
> | 1 | `64` | `0xe5Bc...419f` | 2026-08-04 |
> | 2 | `64` | `0x947B...0277` | 2025-07-18 |
> | 3 | `64` | `0x1101...A9D4` (EOA) | 2025-03-13 |

---
## ⚡ Authority Concentration

The following addresses hold permissions across multiple contracts or roles in this dependency stack. Concentration of authority increases systemic risk — a single compromised key or colluding multisig can affect multiple systems.

### 🟠 `0xc07e000044F95655c11fda4cD37F70A94d7e0a7d` — Core
Controls **21 role(s)** across **17 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| Stablecoin `0x57aB...4Bec` | `owner()` | `setOperator(address _operator, bool _valid)`, `mint(address _to, uint256 _amount)`, `renounceOwnership()`, `transferOwnership(address newOwner)` +5 more | — |
| ResupplyRegistry `0x1010...7D94` | `owner()` | `setL2Manager(address _newAddress)`, `setLiquidationHandler(address _newAddress)`, `setFeeDeposit(address _newAddress)`, `setRedemptionHandler(address _newAddress)` +9 more | — |
| Voter `0x1111...76E6` | `owner()` | `cancelProposal(uint256 id)`, `setMinCreateProposalPct(uint256 pct)`, `setQuorumPct(uint256 pct)`, `setMinTimeBetweenProposals(uint256 _cooldown)` +3 more | — |
| VeCrvOperator `0x03E1...d341` | `owner()` | `setManager(address _manager)`, `claimFees()`, `claimFees(bool wrap, address recipient)`, `delegateBoost()` +5 more | — |
| PairAdder `0x0950...1D27` | `owner()` | `addPair(address _pair)` | — |
| BorrowLimitController `0x0950...BB7D` | `owner()` | `cancelRamp(address _pair)`, `setPairBorrowLimitRamp(address _pair, uint256 _newBorrowLimit, uint256 _endTime)` | — |
| TreasuryManagerUpgradeable `0x4CF9...0403` | `CORE()` | `setManager(address _manager)` | — |
| TreasuryManagerUpgradeable `0x4CF9...0403` | `owner()` | `setManager(address _manager)` | — |
| TreasuryManagerUpgradeable `0x4CF9...0403` | `upgradeability (UUPS)` | `upgradeTo(address)`, `upgradeToAndCall(address,bytes)` | — |
| UpgradeOperator `0x82ba...5543` | `owner()` | `setManager(address _manager)`, `upgradeToAndCall(address target, address newImplementation, bytes calldata data)` | — |
| GuardianUpgradeable `0xA474...74E3` | `CORE()` | `setGuardian(address _guardian)`, `setGuardedRegistryKey(string memory _key, bool _guarded)` | — |
| GuardianUpgradeable `0xA474...74E3` | `owner()` | `setGuardian(address _guardian)`, `setGuardedRegistryKey(string memory _key, bool _guarded)` | — |
| GuardianUpgradeable `0xA474...74E3` | `upgradeability (UUPS)` | `upgradeTo(address)`, `upgradeToAndCall(address,bytes)` | — |
| ResupplyPairDeployer `0x5555...C2Ea` | `owner()` | `setCreationCode(bytes calldata _creationCode)`, `setDefaultConfigData(address _oracle, address _rateCalculator, uint256 _maxLTV, uint256 _initialBorrowLimit, uint256 _liquidationFee, uint256 _mintFee, uint256 _protocolRedemptionFee)`, `addSupportedProtocol(string memory _protocolName, uint256 _amountToBurn, uint256 _minShareBurnAmount, bytes4 _borrowTokenSig, bytes4 _collateralTokenSig)`, `setApprovedDeployer(address _deployer, bool _approved)` +3 more | — |
| RedemptionHandler `0x5eeB...A025` | `owner()` | `setBaseRedemptionFee(uint256 _fee)`, `setDiscountInfo(uint256 _rate, uint256 _maxUsage, uint256 _maxDiscount)`, `setOverusageInfo(uint256 _rate, uint256 _start, uint256 _end)`, `setWeightLimit(uint256 _weightLimit)` +2 more | — |
| LiquidationHandler `0x8888...2634` | `owner()` | `setLiquidationIncentive(uint256 _incentive)`, `distributeCollateralAndClearDebt(address _collateral)` | — |
| InsurancePool `0x0000...b577` | `owner()` | `setWithdrawTimers(uint256 _withdrawLength, uint256 _withdrawWindow)`, `setMinimumHeldAssets(uint256 _minimum)` | — |
| PriceWatcher `0xAaaa...9251` | `owner()` | `setOracle()` | — |
| GovStaker `0x2222...B953` | `owner()` | `setCooldownEpochs(uint24 _epochs)`, `addReward(address _rewardsToken, address _rewardsDistributor, uint256 _rewardsDuration)`, `setRewardsDistributor(address _rewardsToken, address _rewardsDistributor)`, `setRewardsDuration(address _rewardsToken, uint256 _rewardsDuration)` +1 more | — |
| GovToken `0x4199...F726` | `owner()` | `setMinter(address _minter)`, `finalizeMinter()`, `renounceOwnership()`, `transferOwnership(address newOwner)` +5 more | — |
| EmissionsController `0x3333...4706` | `owner()` | `setReceiverWeights(uint256[] memory _receiverIds, uint256[] memory _newWeights)`, `registerReceiver(address _receiver)`, `deactivateReceiver(uint256 _id)`, `activateReceiver(uint256 _id)` +2 more | — |

### 🟢 `0xFE11a5009f2121622271e7dd0FD470264e076af6` — Gnosis Safe 3/5
Controls **4 role(s)** across **4 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| VeCrvOperator `0x03E1...d341` | `manager()` | `claimFees()`, `claimFees(bool wrap, address recipient)`, `delegateBoost()`, `extendLock()` +4 more | — |
| TreasuryManagerUpgradeable `0x4CF9...0403` | `manager()` | `retrieveToken(address _token, address _to)`, `retrieveTokenExact(address _token, address _to, uint256 _amount)`, `retrieveETH(address _to)`, `retrieveETHExact(address _to, uint256 _amount)` +9 more | — |
| UpgradeOperator `0x82ba...5543` | `manager()` | `upgradeToAndCall(address target, address newImplementation, bytes calldata data)` | — |
| GuardianUpgradeable `0xA474...74E3` | `guardian()` | `pauseAllPairs()`, `pausePair(address pair)`, `cancelProposal(uint256 proposalId)`, `updateProposalDescription(uint256 proposalId, string calldata newDescription)` +7 more | — |

### 🟠 `0x1a44076050125825900e736c501f859c50fE728c` — EndpointV2
Controls **2 role(s)** across **2 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| Stablecoin `0x57aB...4Bec` | `endpoint()` | `send(SendParam calldata _sendParam, MessagingFee calldata _fee, address _refundAddress)` | — |
| GovToken `0x4199...F726` | `endpoint()` | `send(SendParam calldata _sendParam, MessagingFee calldata _fee, address _refundAddress)` | — |

### 🟠 `0x10101010E0C3171D894B71B3400668aF311e7D94` — ResupplyRegistry
Controls **2 role(s)** across **2 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| Stablecoin `0x57aB...4Bec` | `operators` | `operators` | — |
| RedemptionHandler `0x5eeB...A025` | `registry()` | `redeemFromPair(address _pair, uint256 _amount, uint256 _maxFeePct, address _receiver, bool _redeemToUnderlying)` | — |

### 🟠 `0x0950000465476F4470e74AeD93E7dd414012BB7D` — BorrowLimitController
Controls **2 role(s)** across **1 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| Core `0xc07e...0a7d` | `Core operator grant (1 grant(s): 0xe7a33174)` | `0xe7a33174` | — |
| Core `0xc07e...0a7d` | `borrowLimitController (Core operator grant)` | `operatorPermissions[BorrowLimitController][*][setBorrowLimit]` | — |

### 🟠 `0x82ba27ee62Fc490f81feFCE5AC9C2f238F8b5543` — UpgradeOperator
Controls **2 role(s)** across **1 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| Core `0xc07e...0a7d` | `Core operator grant (2 grant(s): upgradeToAndCall)` | `upgradeToAndCall(address,bytes)`, `upgradeToAndCall(address,bytes)` | — |
| Core `0xc07e...0a7d` | `upgradeOperator (Core operator grant)` | `operatorPermissions[UpgradeOperator][*][upgradeToAndCall]` | — |

### 🟠 `0xA4745e0B1F40ab3DCFD98F381835De591a8974E3` — ERC1967Proxy
Controls **2 role(s)** across **1 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| Core `0xc07e...0a7d` | `Core operator grant (10 grant(s): 0x193e3f0a, 0x398d2ce9, 0x48741376, 0x8456cb59 …)` | `0x193e3f0a`, `0x398d2ce9`, `0x48741376`, `0x8456cb59` +6 more | — |
| Core `0xc07e...0a7d` | `guardian (Core operator grant)` | `operatorPermissions[UpgradeOperator][GuardianUpgradeable][pauseAllPairs...]` | — |

### 🟠 `0x3F7C15d053Ab332D194D0040815E466d34387E40` — ERC1967Proxy
Controls **2 role(s)** across **2 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| Core `0xc07e...0a7d` | `redemptionOperator (Core-owned)` | `owner() [RedemptionOperator.setManager/setApprovedCaller/sweep]` | — |
| RedemptionHandler `0x5eeB...A025` | `redemptionOperator()` | `redeemFromPair(address _pair, uint256 _amount, uint256 _maxFeePct, address _receiver, bool _redeemToUnderlying)` | — |


---
## ⛔ Sanctions Screening

| Source | Status |
|---|---|
| OFAC SDN | ✅ OFAC SDN screened (127 ETH addresses, cache: 2026-12-21) |
| Chainalysis | — Chainalysis not configured (no API key) |
| **Result** | 56 addresses screened · ✅ 0 flagged |

---
## EOA Exposure Summary

✅ No direct EOA role holders detected.

---
## ⚠️ Scan Integrity Report

🟡 **WARN — NO_ABI**  `0x79Fd322a6619292Bc08ac0B3b58B593FF4FeC51F`
  ABI unavailable (API status=0)

🟡 **WARN — NO_SOURCE**  `0x79Fd322a6619292Bc08ac0B3b58B593FF4FeC51F`
  Contract is verified but SourceCode field is empty

🟡 **WARN — NO_ABI**  `0x79Fd322a6619292Bc08ac0B3b58B593FF4FeC51F`
  ABI unavailable (API status=0)

🟡 **WARN — NO_SOURCE**  `0x79Fd322a6619292Bc08ac0B3b58B593FF4FeC51F`
  Contract is verified but SourceCode field is empty

_All ERRORs absent — WARN items are informational only._
