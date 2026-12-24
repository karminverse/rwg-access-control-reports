# Trustfall — Access Control Report — Staked USDe (sUSDe)

| Field | Value |
|---|---|
| Contract | `0x9D39A5DE30e57443BfF2A8307A4256c8797A3497` |
| Token | Staked USDe (sUSDe) |
| Name | StakedUSDeV2 |
| Chain | Ethereum |
| Proxy Status | ✅ No |
| OZ AccessControl | ✅ Yes |
| Ownable | ✅ Yes |
| Pausable | — |
| ERC-4626 Vault | ✅ Underlying: `0x4c9EDD5852cd905f086C759E8383e09bff1E68B3` |
| Control Surface | — |
| Scan Integrity | ✅ No issues detected |
| Report Date | 2026-12-21 18:44 UTC |

### Surface Summary

| Field | Value |
|---|---:|
| Contracts | 7 |
| Role slots | 18 |
| Privileged Fns | 25 |
| EOA Holders | 4 ⚠️ |
| Critical Roles | 3 ⚠️ |

## Changes Since Last Scan

> Comparing **2026-12-14T19:58:27Z** (block 26630613) → **2026-12-21T18:41:39Z** (block 26680487).

### Parameters
- 🔄 `transferInRewards` on **StakingRewardsDistributor** (`0xf2fa33…b439`)
    - set_at_block: `26628369` → `26678643`


## 📋 Protocol Context

> *From protocol profile: Ethena / StakedUSDeV2 (ERC-4626 Vault)*

<details>
<summary><strong>Architecture</strong></summary>

- **Architectural shape:** Inherits USDe's authority model — Safe 5/10 holds REWARDER_ROLE + DEFAULT_ADMIN_ROLE; one EOA holds operator() on StakingRewardsDistributor (downstream reward inflows). Cooldown duration is the primary withdrawal-control lever. 70 sanctioned addresses correctly enforced via FULL_RESTRICTED_STAKER_ROLE blacklist.
- **ERC-4626 vault:** deposit USDe, receive sUSDe shares that appreciate as rewards stream in
- **Yield accrual:** REWARDER_ROLE calls transferInRewards() -> USDe added without minting shares -> price-per-share rises
- **Vesting:** incoming rewards vest linearly over VESTING_PERIOD (8 hours) via StakedUSDe.getUnvestedAmount()
- **Cooldown system:** when cooldownDuration > 0, withdraw/redeem revert; users must call cooldownShares/cooldownAssets then unstake() after the wait
- USDeSilo (0x7fc7...3425) escrows USDe during the cooldown window — funds are held by the silo, not the vault
- **Two-tier blacklist:** FULL_RESTRICTED (cannot send/receive/redeem; seizable) vs SOFT_RESTRICTED (cannot deposit/mint)
- **SingleAdminAccessControl:** only one DEFAULT_ADMIN at a time, with two-step transferAdmin + acceptAdmin handoff
- NOT a proxy — direct deployment, bytecode is immutable; silo() reference is immutable

**Referenced material**

- **[DOCS]** [Official sUSDe staking mechanics](https://docs.ethena.fi/solution-design/staking-usde)
- **[AUDIT]** [Code4rena audit (Oct 2023)](https://code4rena.com/reports/2023-10-ethena)

</details>

<details>
<summary><strong>Function Interaction Paths</strong></summary>

- **`addToBlacklist(addr, isFullBlacklisting=true)`** (`BLACKLIST_MANAGER_ROLE (or DEFAULT_ADMIN_ROLE)`)
  - _beforeTokenTransfer reverts when from OR to holds FULL_RESTRICTED_STAKER_ROLE — blocks deposit, redeem, transfer, and cooldown flows
  - Target's sUSDe balance becomes inaccessible — cannot be moved, unstaked, or redeemed by the user
  - Admin gains the ability to call redistributeLockedAmount() to reassign the frozen balance
  - ⚠️ *FULL blacklist has SUPPLY-level blast radius — it freezes vault shares, not just outbound transfers. Currently held by two EOAs (single-key risk).*
- **`addToBlacklist(addr, isFullBlacklisting=false)`** (`BLACKLIST_MANAGER_ROLE (or DEFAULT_ADMIN_ROLE)`)
  - Target gains SOFT_RESTRICTED_STAKER_ROLE — deposit() and mint() revert for this address
  - Existing sUSDe remains transferable; cooldown and redeem flows continue to work
  - ⚠️ *Soft tier is a deposit gate only — no fund-seizure path, no transfer block*
- **`setCooldownDuration(0)`** (`DEFAULT_ADMIN_ROLE`)
  - Contract switches to standard ERC-4626 mode — withdraw() and redeem() become callable
  - cooldownShares/cooldownAssets revert (OperationNotAllowed)
  - USDeSilo still holds any in-flight cooldown balances from the prior mode
  - ⚠️ *Removes all withdrawal friction — enables instant exits, which is a bank-run vector on a vault backing FiRM collateral*
- **`setCooldownDuration(7776000)`** (`DEFAULT_ADMIN_ROLE`)
  - Sets cooldown to the contract maximum (MAX_COOLDOWN_DURATION = 90 days)
  - withdraw/redeem revert; users must go through cooldownShares -> wait -> unstake
  - USDeSilo holds all unstaking USDe for up to 90 days
  - ⚠️ *Max cooldown traps user funds for 90 days — critical liquidity risk for any lending protocol pricing sUSDe as near-liquid collateral*
- **`transferInRewards(amount)`** (`REWARDER_ROLE`)
  - Pulls USDe from caller into the vault; no new sUSDe shares minted
  - Amount vests over 8h via getUnvestedAmount() — totalAssets() rises gradually
  - Exchange rate sUSDe/USDe increases for all holders proportionally
  - ⚠️ *Yield injection point. Oversized or mistimed amounts distort sUSDe pricing; underflow to zero starves yield but does not burn principal.*
- **`redistributeLockedAmount(from, to)`** (`DEFAULT_ADMIN_ROLE`)
  - Requires `from` to hold FULL_RESTRICTED_STAKER_ROLE — reverts otherwise
  - Burns the entire sUSDe balance of `from`; mints an equal share amount to `to`
  - If `to == address(0)`, the USDe backing those shares is withdrawn to the admin
  - ⚠️ *Confiscation primitive — admin can seize sanctioned users' vault shares or unwind them to underlying USDe. Scanner observed 1 historical call on 2026-01-15.*
- **`rescueTokens(token, amount, to)`** (`DEFAULT_ADMIN_ROLE`)
  - Transfers arbitrary ERC20 balances out of the vault
  - Explicitly reverts when token == USDe — protects underlying vault backing
  - ⚠️ *Cannot touch USDe principal. Risk is limited to reward tokens or stuck transfers.*

</details>

<details>
<summary><strong>Cross-Contract Dependencies</strong></summary>

- **`USDe`** — `0x4c9EDD5852cd905f086C759E8383e09bff1E68B3`
  - *Relation:* Underlying asset (ERC-4626 asset()) — cannot be rescued out; vault is pure wrapper
- **`USDeSilo`** — `0x7fC7C91D556b400aFa565013e3F32055A0713425`
  - *Relation:* Cooldown escrow — holds unstaking USDe during the cooldown window; silo() is immutable on vault
- **`StakingRewardsDistributor`** — `0xf2fa332bD83149c66b09B45670bCe64746C6b439`
  - *Relation:* Holds REWARDER_ROLE — its operator() (EOA 0xe388...646e, CRITICAL) triggers transferInRewards
- **`Safe_5of11_Admin`** — `0x3B0AAf6e6fCd4a7cEEf8c92C32DFeA9E64dC1862`
  - *Relation:* DEFAULT_ADMIN_ROLE + REWARDER_ROLE — primary governance multisig
- **`Safe_3of11_Rewarder`** — `0x71E4f98e8f20C88112489de3DDEd4489802a3A87`
  - *Relation:* REWARDER_ROLE — secondary rewarder multisig (3/10 threshold)

</details>

## 📑 Table of Contents

1. [Analyst Focus Areas](#analyst-focus-areas)
2. Contracts
   - [sUSDe ★](#c-0x9d39a5de30e57443bff2a8307a4256c8797a3497)
   - [EthenaTimelockController](#c-0xe8dc0fab349ea169283c48ccfd09d797e6db7c94)
   - [StakingRewardsDistributor](#c-0xf2fa332bd83149c66b09b45670bce64746c6b439)
   - [USDeSilo](#c-0x7fc7c91d556b400afa565013e3f32055a0713425)
3. [⚡ Authority Concentration](#-authority-concentration)
4. [⛔ Sanctions Screening](#-sanctions-screening)
5. [EOA Exposure Summary](#eoa-exposure-summary)
6. [✅ Scan Integrity](#scan-integrity)

## Analyst Focus Areas &nbsp;&nbsp;☑ Profile reviewed

> **Observational findings — not risk determinations.** Each item below is a focus point for the Risk Analyst to interpret against collateralization context and the protocol's stated intent. Attention levels (CRITICAL / HIGH / LOW) reflect the scanner's heuristic weight — not a realized risk to FiRM. These observations support future risk assessments; they do not constitute one.

> **2 critical-attention** and **17 high-attention** observation(s) across 7 contract(s).

<details>
<summary><strong>View findings (collapsed — profile reviewed)</strong></summary>


### 🔴 CRITICAL (2)

- 🔴 [**Observed: EOA holds `EXECUTOR_ROLE` on EthenaTimelockController**](#c-0xe8dc0fab349ea169283c48ccfd09d797e6db7c94) — `0x352040dC5F272563A2d6e0eF7ABcd567A7440E8f` (EOA) — single key controls a role whose functions (`execute`, `executeBatch`) may reach inherited [SUPPLY] authority via StakedUSDeV2. Inheritance is a dependency-graph edge — verify these functions actually exercise it before treating it as a confirmed path. Assess custody and intent.
- 🔴 [**Observed: EOA holds `operator()` on StakingRewardsDistributor**](#c-0xf2fa332bd83149c66b09b45670bce64746c6b439) — `0xe3880B792F6F0f8795CbAACd92E7Ca78F5d3646e` (EOA) — single key controls [SUPPLY] capability. Assess custody and intent.

### 🟠 HIGH (17)

- 🟠 [**Observed: EOA holds `BLACKLIST_MANAGER_ROLE` on StakedUSDeV2**](#c-0x9d39a5de30e57443bff2a8307a4256c8797a3497) — `0x21F9236e8EE76474284FE8cdE6EcE6c8D19D781e` (EOA) — single key controls privileged functions. Assess custody and intent.
- 🟠 [**Observed: EOA holds `BLACKLIST_MANAGER_ROLE` on StakedUSDeV2**](#c-0x9d39a5de30e57443bff2a8307a4256c8797a3497) — `0x49e9f81A5cE0d492799c14049aEF12Df7BC955fE` (EOA) — single key controls privileged functions. Assess custody and intent.

<details>
<summary>💰 **Observed: 3 role(s) with supply-altering capability** — Supply-altering surface — assess each holder's custody and governance. Expand for all roles (each links to its contract card).</summary>

- 💰 [**`DEFAULT_ADMIN_ROLE` on StakedUSDeV2**](#c-0x9d39a5de30e57443bff2a8307a4256c8797a3497) — 0x9D39...3497 — held by 0xE8Dc...7c94 — open the role card for holder identities & admin chain.
- 💰 [**`REWARDER_ROLE` on StakedUSDeV2**](#c-0x9d39a5de30e57443bff2a8307a4256c8797a3497) — 0x9D39...3497 — 3 holders — open the role card for holder identities & admin chain.
- 💰 [**`operator()` on StakingRewardsDistributor**](#c-0xf2fa332bd83149c66b09b45670bce64746c6b439) — 0xf2fa...b439 — held by 0xe388...646e — open the role card for holder identities & admin chain.

</details>

- 🚦 **Observed: no observable pause mechanism for supply** — Supply-altering surface detected on `StakedUSDeV2`, `StakingRewardsDistributor` but no PAUSE-capable role or pause()/unpause() ABI declaration was found across any in-scope contract. In an incident, there is no on-chain path to halt new issuance. Verify whether this is intentional (e.g. supply gated at a higher-level Fed or Custodian contract) or an oversight.
- 🔗 [**Observed: supply authority chain on EthenaTimelockController**](#c-0xe8dc0fab349ea169283c48ccfd09d797e6db7c94) — Chain: StakedUSDeV2 → `DEFAULT_ADMIN_ROLE` → EthenaTimelockController. Controlled by: `CANCELLER_ROLE`, `EXECUTOR_ROLE`, `PROPOSER_ROLE`. Assess custody — compromise of this chain could affect root token supply.
- 🔗 [**Observed: supply authority chain on Safe**](#c-0xe8dc0fab349ea169283c48ccfd09d797e6db7c94) — Chain: StakedUSDeV2 → `DEFAULT_ADMIN_ROLE` → Safe. Controlled by: `Safe Owners (3/6 required)`. Assess custody — compromise of this chain could affect root token supply.
- 🔗 [**Observed: supply authority chain on GnosisSafe**](#c-0x9d39a5de30e57443bff2a8307a4256c8797a3497) — Chain: StakedUSDeV2 → `REWARDER_ROLE` → GnosisSafe. Controlled by: `Safe Owners (3/10 required)`. Assess custody — compromise of this chain could affect root token supply.

<details>
<summary>🔓 **2 No-Timelock-in-admin-chain supply finding(s) across 2 contract(s)** — Supply-capable roles with no Timelock in the direct admin chain — a supply-altering call can land in one block once the holder's governance threshold is met. Expand to review each role + holder and verify whether it is a real supply path or a transitive getter-pointer edge. FiRM-lens: no analyst-observable buffer between decision and action.</summary>

- ⚠️ [**No Timelock in admin chain: `REWARDER_ROLE` on StakedUSDeV2**](#c-0x9d39a5de30e57443bff2a8307a4256c8797a3497) — `REWARDER_ROLE` has SUPPLY capability and is held by: `0x3B0A...1862` (Safe), `0x71E4...3A87` (Safe), `0xf2fa...b439` (Contract). No Timelock contract appears in the direct admin chain — supply-altering calls can land in a single block once the role-holder's governance threshold is met. FiRM-lens: no analyst-observable buffer between decision and action.
- ⚠️ [**No Timelock in admin chain: `operator()` on StakingRewardsDistributor**](#c-0xf2fa332bd83149c66b09b45670bce64746c6b439) — `operator()` has SUPPLY capability and is held by: `0xe388...646e` (EOA). No Timelock contract appears in the direct admin chain — supply-altering calls can land in a single block once the role-holder's governance threshold is met. FiRM-lens: no analyst-observable buffer between decision and action.

</details>


<details>
<summary>🔄 **2 volatile parameter(s) observed across 2 contract(s) (≥5 historical changes each)** — Operational tempo signal — high-velocity setters indicate active governance maintenance, oracle keepers, or routinely-tuned risk parameters. Expand to review each parameter's change count and current value; assess against the protocol's stated intent.</summary>

- 🔄 [**Observed: volatile parameter `transferInRewards` on StakedUSDeV2**](#c-0x9d39a5de30e57443bff2a8307a4256c8797a3497) — `transferInRewards(uint256 amount)` changed 7 times. Current value: ``. Assess change pattern.
- 🔄 [**Observed: volatile parameter `transferInRewards` on StakingRewardsDistributor**](#c-0xf2fa332bd83149c66b09b45670bce64746c6b439) — `transferInRewards(uint256 _rewardsAmount)` changed 3025 times. Current value: ``. Assess change pattern.

</details>

- 🟠 [**Observed: functions skip the timelock delay on EthenaTimelockController**](#c-0xe8dc0fab349ea169283c48ccfd09d797e6db7c94) — `WHITELISTED_EXECUTOR_ROLE` (Safe 5/10 `0x3B0A...1862`) can make the timelock call, through `executeWhitelisted` / `executeWhitelistedBatch`, at once and with any arguments: `setPeer` on `0x211c...e5d2`, outside this scan, which the timelock owns and which holds this scan's StakedUSDeV2. Every other call, any change to this list and any grant of the role still waits the 1d delay. FiRM-lens: no analyst-observable buffer between decision and action for these functions.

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
<a id="c-0x9d39a5de30e57443bff2a8307a4256c8797a3497"></a>
## StakedUSDeV2 `0x9D39A5DE30e57443BfF2A8307A4256c8797A3497`

🔒 **Immutable References:** `silo()` → USDeSilo

✅ **Two-step admin transfer:** `transferAdmin + acceptAdmin` — prevents accidental hand-off (request → accept flow).

### 🟢 `DEFAULT_ADMIN_ROLE`

**Hash:** `0x0000000000000000000000000000000000000000000000000000000000000000`  
**Managed by:** `DEFAULT_ADMIN_ROLE`  
**Privileged write functions:**  
**Capabilities:** ⚙️ **CONFIG** 💰 **SUPPLY**
- `setCooldownDuration(uint24 duration)` — Set cooldown duration. If cooldown duration is set to zero, the StakedUSDeV2 behavior changes to follow ERC4626 standard and disables cooldownShares and cooldownAssets methods. If cooldown duration is greater than zero, the ERC4626 withdrawal and redeem functions are disabled, breaking the ERC4626 standard, and enabling the cooldownShares and the cooldownAssets functions. `[CONFIG]`
- `rescueTokens(address token, uint256 amount, address to)` — Allows the owner to rescue tokens accidentally sent to the contract. Note that the owner cannot rescue USDe tokens because they functionally sit here `[CONFIG]`
- `redistributeLockedAmount(address from, address to)` — Burns the full restricted user amount and mints to the desired owner address. / `[SUPPLY]`
- `transferAdmin(address newAdmin)` — Transfer the admin role to a new address This can ONLY be executed by the current admin
- `grantRole(bytes32 role, address account)` — grant a role can only be executed by the current single admin admin role cannot be granted externally
- `revokeRole(bytes32 role, address account)` — revoke a role can only be executed by the current admin admin role cannot be revoked
- `acceptAdmin()` — Second step of `transferAdmin + acceptAdmin` — callable by the pending holder set via `transferAdmin`, not by the current role. Included here to surface the full transfer handoff. `[CONFIG]`

**Members (1):**

| Address | Name / Type | Risk | Granted | Source | Details |
|---|---|---|---|---|---|
| `0xE8Dc0Fab349EA169283C48Ccfd09d797E6DB7c94` | TimelockController (1d) | 🟢 LOW | 2026-07-20 | Events only · hasRole ✓ | 1d delay (⚠ changed 1x) |

**🕘 Previous Holders (1)** _(verified inactive — `hasRole`/`is` returned false)_:

| Address | Name / Type | Granted | Status |
|---|---|---|---|
| `0x3B0AAf6e6fCd4a7cEEf8c92C32DFeA9E64dC1862` | Gnosis Safe 5/10 | 2023-11-14 | 🕘 HISTORICAL |


**Delay history for `TimelockController (1d)` (0xE8Dc...7c94):** 1d → 1d

### 🟠 `REWARDER_ROLE`

**Hash:** `0xbeec13769b5f410b0584f69811bfd923818456d5edcf426b0e31cf90eed7a3f6`  
**Managed by:** `DEFAULT_ADMIN_ROLE`  
**Privileged write functions:**  
**Capabilities:** 💰 **SUPPLY**
- `transferInRewards(uint256 amount)` — Allows the owner to transfer rewards from the controller contract into this contract. / `[SUPPLY]`

**Members (3):**

| Address | Name / Type | Risk | Granted | Source | Details |
|---|---|---|---|---|---|
| `0x3B0AAf6e6fCd4a7cEEf8c92C32DFeA9E64dC1862` | Gnosis Safe 5/10 | 🟢 LOW | 2023-11-14 | Events only · hasRole ✓ | 5/10 signers |
| `0x71E4f98e8f20C88112489de3DDEd4489802a3A87` | Gnosis Safe 3/10 | 🟢 LOW | 2024-01-17 | Events only · hasRole ✓ | 3/10 signers |
| `0xf2fa332bD83149c66b09B45670bCe64746C6b439` | StakingRewardsDistributor | 🟠 HIGH | 2024-03-12 | Events only · hasRole ✓ |  |

**Signers of `Gnosis Safe 5/10` (0x3B0A...1862):**

| Signer | Type | Owner Since | Notes |
|---|---|---|---|
| `0x66096e581863EC2682e4E317Da41B80510a274F6` | EOA | 2026-06-03 | EOA |
| `0x18d32B1AB042b5E9a3430e77fDE8B4783A019234` | EOA | 2025-04-29 | EOA |
| `0xb93C042c688F1Cf038bab03C4F832F2630Bb7d8F` | EOA | 2025-04-11 | EOA |
| `0x66892C66711B2640360C3123E6C23C0cFa50550F` | EOA | 2024-04-04 | EOA |
| `0xE3F95F2e1aDEC092337FB5D93C1fE87558658b11` | EOA | 2024-04-04 | EOA |
| `0x99682F56F4ccCF61BD7e449924f2f62D395e1E45` | EOA | 2024-02-21 | EOA |
| `0x980742eDEA6b0df3566C19Ff4945c57E95449a13` | EOA | 2025-10-15 | EOA |
| `0x54D0D64f7326b128959bf37Ed7B5f2510656a471` | EOA | 2023-11-20 | EOA |
| `0xE987E14b2E204fdf5827a3cFCa7D476E8Df6a99E` | EOA | 2023-11-15 | EOA |
| `0xe5cA87dA3A209aD85FdcbB515e1bD92644e9E1A6` | EOA | 2023-11-15 | EOA |

**Quorum history:**
  - 2023-11-14: 🔴 decreased 5 → 2
  - 2023-11-20: 🟢 increased 2 → 3
  - 2023-11-20: 🟢 increased 3 → 4
  - 2024-01-17: 🟢 increased 4 → 5

**Signers of `Gnosis Safe 3/10` (0x71E4...3A87):**

| Signer | Type | Owner Since | Notes |
|---|---|---|---|
| `0x66096e581863EC2682e4E317Da41B80510a274F6` | EOA | 2026-05-28 | EOA |
| `0x18d32B1AB042b5E9a3430e77fDE8B4783A019234` | EOA | 2025-04-29 | EOA |
| `0xb93C042c688F1Cf038bab03C4F832F2630Bb7d8F` | EOA | 2025-04-10 | EOA |
| `0x66892C66711B2640360C3123E6C23C0cFa50550F` | EOA | 2025-01-02 | EOA |
| `0xE3F95F2e1aDEC092337FB5D93C1fE87558658b11` | EOA | 2024-10-10 | EOA |
| `0x99682F56F4ccCF61BD7e449924f2f62D395e1E45` | EOA | 2024-02-21 | EOA |
| `0x980742eDEA6b0df3566C19Ff4945c57E95449a13` | EOA | 2025-10-16 | EOA |
| `0x54D0D64f7326b128959bf37Ed7B5f2510656a471` | EOA | — | EOA |
| `0xE987E14b2E204fdf5827a3cFCa7D476E8Df6a99E` | EOA | — | EOA |
| `0xe5cA87dA3A209aD85FdcbB515e1bD92644e9E1A6` | EOA | — | EOA |

**Quorum history:**
  - 2025-10-23: ⚪ unchanged 3 → 3

### 🟢 `admin()`


**Members (1):**

| Address | Name / Type | Risk | Granted | Source | Details |
|---|---|---|---|---|---|
| `0xE8Dc0Fab349EA169283C48Ccfd09d797E6DB7c94` | TimelockController (1d) | 🟢 LOW | — | Events only | 1d delay (⚠ changed 1x) |


**Delay history for `TimelockController (1d)` (0xE8Dc...7c94):** 1d → 1d

### 🟢 `owner()`


**Members (1):**

| Address | Name / Type | Risk | Granted | Source | Details |
|---|---|---|---|---|---|
| `0xE8Dc0Fab349EA169283C48Ccfd09d797E6DB7c94` | TimelockController (1d) | 🟢 LOW | — | Storage only | 1d delay (⚠ changed 1x) |


**Delay history for `TimelockController (1d)` (0xE8Dc...7c94):** 1d → 1d

### 🔴 `BLACKLIST_MANAGER_ROLE`

**Hash:** `0xf988e4fb62b8e14f4820fed03192306ddf4d7dbfa215595ba1c6ba4b76b369ee`  
**Managed by:** `DEFAULT_ADMIN_ROLE`  
**Privileged write functions:**
- `addToBlacklist(address target, bool isFullBlacklisting)` — Allows the owner (DEFAULT_ADMIN_ROLE) and blacklist managers to blacklist addresses. /
- `removeFromBlacklist(address target, bool isFullBlacklisting)` — Allows the owner (DEFAULT_ADMIN_ROLE) and blacklist managers to un-blacklist addresses. /

**Members (3):**

| Address | Name / Type | Risk | Granted | Source | Details |
|---|---|---|---|---|---|
| `0x21F9236e8EE76474284FE8cdE6EcE6c8D19D781e` | EOA | 🔴 CRITICAL | 2024-06-18 | Events only · hasRole ✓ | ⚠️ Single private key |
| `0x3B0AAf6e6fCd4a7cEEf8c92C32DFeA9E64dC1862` | Gnosis Safe 5/10 | 🟢 LOW | 2024-04-29 | Events only · hasRole ✓ | 5/10 signers |
| `0x49e9f81A5cE0d492799c14049aEF12Df7BC955fE` | EOA | 🔴 CRITICAL | 2026-01-13 | Events only · hasRole ✓ | ⚠️ Single private key |

**Signers of `Gnosis Safe 5/10` (0x3B0A...1862):**

| Signer | Type | Owner Since | Notes |
|---|---|---|---|
| `0x66096e581863EC2682e4E317Da41B80510a274F6` | EOA | 2026-06-03 | EOA |
| `0x18d32B1AB042b5E9a3430e77fDE8B4783A019234` | EOA | 2025-04-29 | EOA |
| `0xb93C042c688F1Cf038bab03C4F832F2630Bb7d8F` | EOA | 2025-04-11 | EOA |
| `0x66892C66711B2640360C3123E6C23C0cFa50550F` | EOA | 2024-04-04 | EOA |
| `0xE3F95F2e1aDEC092337FB5D93C1fE87558658b11` | EOA | 2024-04-04 | EOA |
| `0x99682F56F4ccCF61BD7e449924f2f62D395e1E45` | EOA | 2024-02-21 | EOA |
| `0x980742eDEA6b0df3566C19Ff4945c57E95449a13` | EOA | 2025-10-15 | EOA |
| `0x54D0D64f7326b128959bf37Ed7B5f2510656a471` | EOA | 2023-11-20 | EOA |
| `0xE987E14b2E204fdf5827a3cFCa7D476E8Df6a99E` | EOA | 2023-11-15 | EOA |
| `0xe5cA87dA3A209aD85FdcbB515e1bD92644e9E1A6` | EOA | 2023-11-15 | EOA |

**Quorum history:**
  - 2023-11-14: 🔴 decreased 5 → 2
  - 2023-11-20: 🟢 increased 2 → 3
  - 2023-11-20: 🟢 increased 3 → 4
  - 2024-01-17: 🟢 increased 4 → 5

### 🔴 `FULL_RESTRICTED_STAKER_ROLE` 🔄 1078 changes · 👤 user

**Hash:** `0x0a4af4bcc1942295207d9f047442ebdae6170a6e324850f758b14cf99b65c3bd`  
**Managed by:** `DEFAULT_ADMIN_ROLE`  

**Members: 1040** _(KYC-whitelisted participants — individual addresses omitted)_


#### 🔧 Permissioned Parameters

**`cooldownDuration`**

| Field | Value |
|---|---|
| Current Value | `0` |
| Hard cap | 🔒 `7776000` (MAX_COOLDOWN_DURATION) |
| Setter | `setCooldownDuration(uint24 duration)` |
| Gated by | `DEFAULT_ADMIN_ROLE` |
| Tags | `CONFIG` |
| Last changed | 2026-11-26 |
| Changed by | `0x3520...0E8f` (EOA) |
| Total changes | 3 |

**Recent changes:**

| # | Value | Set By | Date |
|---|---|---|---|
| 1 | `0` | `0x3520...0E8f` (EOA) | 2026-11-26 |
| 2 | `duration=86400` | `0x3B0A...1862` (Gnosis Safe 5/10) | 2026-03-16 |
| 3 | `duration=604800` | `0x3B0A...1862` (Gnosis Safe 5/10) | 2023-11-20 |

#### 💰 Supply Actions

_Mint / redeem / burn call tracking — last 5 calls per function, total counts preserved._

**`redistributeLockedAmount`** *(per-asset)*

| Field | Value |
|---|---|
| Setter | `redistributeLockedAmount(address from, address to)` |
| Gated by | `DEFAULT_ADMIN_ROLE` |
| Tags | `SUPPLY` |
| Last called | 2026-05-12 |
| Called by | `0x3B0A...1862` (Gnosis Safe 5/10) |
| Total calls | 2 |

**Recent changes:**

| # | Asset | Value | Set By | Date |
|---|---|---|---|---|
| 1 | EOA | `to=0x3B0AAf6e6fCd4a7cEEf8c92C32DFeA9E64dC1862` | `0x3B0A...1862` (Gnosis Safe 5/10) | 2026-05-12 |
| 2 | EOA | `to=0x3B0AAf6e6fCd4a7cEEf8c92C32DFeA9E64dC1862` | `0x3B0A...1862` (Gnosis Safe 5/10) | 2026-01-15 |

**`transferInRewards`** 🔄 **ACTIVE** (7 changes)

> ⚠️ This parameter has been changed **7 times** — monitor for unexpected modifications.

| Field | Value |
|---|---|
| Setter | `transferInRewards(uint256 amount)` |
| Gated by | `REWARDER_ROLE` |
| Tags | `SUPPLY` |
| Last called | 2024-03-07 |
| Called by | `0x71E4...3A87` (Gnosis Safe 3/10) |
| Total calls | 7 🔄 |

**Recent changes (showing last 5 of 7):**

| # | Value | Set By | Date |
|---|---|---|---|
| 1 | `amount=2213611000000000000000000 (2,213,611.000000e18)` | `0x71E4...3A87` (Gnosis Safe 3/10) | 2024-03-07 |
| 2 | `amount=1066248000000000000000000 (1,066,248.000000e18)` | `0x71E4...3A87` (Gnosis Safe 3/10) | 2024-02-29 |
| 3 | `amount=227500000000000000000000 (227,500.000000e18)` | `0x71E4...3A87` (Gnosis Safe 3/10) | 2024-02-23 |
| 4 | `amount=403438000000000000000000 (403,438.000000e18)` | `0x71E4...3A87` (Gnosis Safe 3/10) | 2024-02-22 |
| 5 | `amount=604063000000000000000000 (604,063.000000e18)` | `0x71E4...3A87` (Gnosis Safe 3/10) | 2024-02-15 |

---
<a id="c-0xe8dc0fab349ea169283c48ccfd09d797e6db7c94"></a>
## > EthenaTimelockController `0xE8Dc0Fab349EA169283C48Ccfd09d797E6DB7c94`

> > 💰 **Inherited supply authority** — holds `DEFAULT_ADMIN_ROLE` on **StakedUSDeV2**. Access controls on this contract gate root token supply.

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
> | StakedUSDeV2 `0x9d39...3497` | `addToBlacklist(address,bool)` | blocked: needs `BLACKLIST_MANAGER_ROLE`, which the timelock does not hold; one delayed grant would unblock it |
> | `0x211c...e5d2`, holds 101.01M StakedUSDeV2, 15.8% of its supply | `0xfc2eb889` | owned by the timelock; outside this scan, its gate is not checked |
> | `0x211c...e5d2`, holds 101.01M StakedUSDeV2, 15.8% of its supply | `setPeer(uint32,bytes32)` | owned by the timelock; outside this scan, its gate is not checked |

> _Not checked, outside this scan: 53 more function(s) on `0x5853...0133`, `0x5d05...ec7c`, `0x5d3a...ef34`, `0x73e3...3728`, `0x8be3...b3b9`, `0xe349...62d3`._

---
<a id="c-0xf2fa332bd83149c66b09b45670bce64746c6b439"></a>
## > StakingRewardsDistributor `0xf2fa332bD83149c66b09B45670bCe64746C6b439`

> > 💰 **Inherited supply authority** — holds `REWARDER_ROLE` on **StakedUSDeV2**. Access controls on this contract gate root token supply.

> 🔒 **Immutable References:** `mintContract()` → EthenaMinting, `STAKING_VAULT()` → sUSDe (StakedUSDeV2), `USDE_TOKEN()` → USDe (USDe)

> ✅ **Two-step admin transfer:** `OZ Ownable2Step` — prevents accidental hand-off (request → accept flow).

### > 🔴 `operator()`

> **Privileged write functions:**  
> **Capabilities:** 💰 **SUPPLY**
> - `transferInRewards(uint256 _rewardsAmount)` — only the operator can call transferInRewards in order to transfer USDe to the staking contract In order to use this function, we need to set this contract as the REWARDER_ROLE in the staking contract `[SUPPLY]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0xe3880B792F6F0f8795CbAACd92E7Ca78F5d3646e` | EOA | 🔴 CRITICAL | — | Storage+Events | ⚠️ Single private key |

### > 🟢 `owner()`

> **Privileged write functions:**  
> **Capabilities:** ⚙️ **CONFIG**
> - `rescueTokens(address _token, address _to, uint256 _amount)` — owner can rescue tokens that were accidentally sent to the contract only available for the owner `[CONFIG]`
> - `setMintingContract(EthenaMinting _newMintingContract)` — sets a new minting contract only available for the owner, high probability that this function never gets called
> - `approveToMintContract(address[] memory _assets)` — approves the desired assets to the minting contract only available for the owner
> - `revokeApprovals(address[] memory _assets, address _target)` — revokes the previously granted ERC20 approvals from a specific address only available for the owner. Can't revoke the approvals from the current minting contract
> - `setOperator(address _newOperator)` — sets a new operator and delegated signer, removing the previous one only available for the owner. We allow the address(0) as a new operator
> - `transferOwnership(address newOwner)` — Starts the ownership transfer of the contract to a new account. Replaces the pending transfer if there is one. Can only be called by the current owner.
> - `acceptOwnership()` — Second step of `OZ Ownable2Step` — callable by the pending holder set via `transferOwnership`, not by the current role. Included here to surface the full transfer handoff. `[CONFIG]`

> **Members (1):**

> | Address | Name / Type | Risk | Granted | Source | Details |
> |---|---|---|---|---|---|
> | `0x3B0AAf6e6fCd4a7cEEf8c92C32DFeA9E64dC1862` | Gnosis Safe 5/10 | 🟢 LOW | — | Storage+Events | 5/10 signers |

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

### > 🟠 `mintingContract()` · 📋 operational


> **Members (1):**

> | Address | Name / Type | Granted | Source | Details |
> |---|---|---|---|---|
> | `0xe3490297a08d6fC8Da46Edb7B6142E4F461b62D3` | EthenaMinting | — | Events only |  |

> #### 🔧 Permissioned Parameters

> **`operator`**

> | Field | Value |
> |---|---|
> | Current Value | `0xe3880B792F6F0f8795CbAACd92E7Ca78F5d3646e` |
> | Setter | `setOperator(address _newOperator)` |
> | Gated by | `owner()` |
> | Tags | — |
> | Last changed | 2024-07-11 |
> | Changed by | `0x3B0A...1862` (Gnosis Safe 5/10) |
> | Total changes | 2 |

> **Recent changes:**

> | # | Value | Set By | Date |
> |---|---|---|---|
> | 1 | `_newOperator=0xe3880B792F6F0f8795CbAACd92E7Ca78F5d3646e` | `0x3B0A...1862` (Gnosis Safe 5/10) | 2024-07-11 |
> | 2 | `0xe3880B792F6F0f8795CbAACd92E7Ca78F5d3646e` | `0xe388...646e` (EOA) | 2024-03-12 |

> #### 💰 Supply Actions

> _Mint / redeem / burn call tracking — last 5 calls per function, total counts preserved._

> **`transferInRewards`** 🔄 **ACTIVE** (3025 changes) 🔴 **SILENT** *(no event)*

> > 🔴 **Silent setter** — no change event emitted. History reconstructed from calldata (txlist, Safe, Timelock, Governor); pre-governance eras may be missing.

> > ⚠️ This parameter has been changed **3025 times** — monitor for unexpected modifications.

> | Field | Value |
> |---|---|
> | Setter | `transferInRewards(uint256 _rewardsAmount)` |
> | Gated by | `operator()` |
> | Tags | `SUPPLY` |
> | Last called | 2026-12-21 |
> | Called by | `0xe388...646e` (EOA) |
> | Total calls | 3025 🔄 |

> **Recent changes (showing last 5 of 3025):**

> | # | Value | Set By | Date |
> |---|---|---|---|
> | 1 | `36701922238095238095238 (36,701.922238e18)` | `0xe388...646e` (EOA) | 2026-12-21 |
> | 2 | `36701922238095238095238 (36,701.922238e18)` | `0xe388...646e` (EOA) | 2026-12-21 |
> | 3 | `36701922238095238095238 (36,701.922238e18)` | `0xe388...646e` (EOA) | 2026-12-20 |
> | 4 | `36701922238095238095238 (36,701.922238e18)` | `0xe388...646e` (EOA) | 2026-12-20 |
> | 5 | `36701922238095238095238 (36,701.922238e18)` | `0xe388...646e` (EOA) | 2026-12-20 |

---
<a id="c-0x7fc7c91d556b400afa565013e3f32055a0713425"></a>
## > USDeSilo `0x7FC7c91D556B400AFa565013E3F32055a0713425`

> _No roles detected._

---
## ⚡ Authority Concentration

The following addresses hold permissions across multiple contracts or roles in this dependency stack. Concentration of authority increases systemic risk — a single compromised key or colluding multisig can affect multiple systems.

### 🟢 `0x3B0AAf6e6fCd4a7cEEf8c92C32DFeA9E64dC1862` — Gnosis Safe 5/10
Controls **7 role(s)** across **3 contract(s)**

| Contract | Role | Privileged Functions | Granted |
|---|---|---|---|
| StakedUSDeV2 `0x9D39...3497` | `BLACKLIST_MANAGER_ROLE` | `addToBlacklist(address target, bool isFullBlacklisting)`, `removeFromBlacklist(address target, bool isFullBlacklisting)` | 2024-04-29 |
| StakedUSDeV2 `0x9D39...3497` | `REWARDER_ROLE` | `transferInRewards(uint256 amount)` | 2023-11-14 |
| EthenaTimelockController `0xE8Dc...7c94` | `PROPOSER_ROLE` | `schedule(address target, uint256 value, bytes calldata data, bytes32 predecessor, bytes32 salt, uint256 delay)`, `scheduleBatch(address[] calldata targets, uint256[] calldata values, bytes[] calldata payloads, bytes32 predecessor, bytes32 salt, uint256 delay)` | 2026-06-12 |
| EthenaTimelockController `0xE8Dc...7c94` | `WHITELISTED_EXECUTOR_ROLE` | `executeWhitelisted(address target, uint256 value, bytes calldata data)`, `executeWhitelistedBatch(address[] calldata targets, uint256[] calldata values, bytes[] calldata payloads)` | 2026-06-12 |
| EthenaTimelockController `0xE8Dc...7c94` | `CANCELLER_ROLE` | `cancel(bytes32 id)` | 2026-06-12 |
| EthenaTimelockController `0xE8Dc...7c94` | `EXECUTOR_ROLE` | `execute(address target, uint256 value, bytes calldata payload, bytes32 predecessor, bytes32 salt)`, `executeBatch(address[] calldata targets, uint256[] calldata values, bytes[] calldata payloads, bytes32 predecessor, bytes32 salt)` | 2026-06-12 |
| StakingRewardsDistributor `0xf2fa...b439` | `owner()` | `rescueTokens(address _token, address _to, uint256 _amount)`, `setMintingContract(EthenaMinting _newMintingContract)`, `approveToMintContract(address[] memory _assets)`, `revokeApprovals(address[] memory _assets, address _target)` +3 more | — |


---
## ⛔ Sanctions Screening

| Source | Status |
|---|---|
| OFAC SDN | ✅ OFAC SDN screened (127 ETH addresses, cache: 2026-12-21) |
| Chainalysis | — Chainalysis not configured (no API key) |
| **Result** | 1101 addresses screened · ⛔ **75 flagged** |

The following addresses were flagged against OFAC SDN and/or Chainalysis databases.  
**Active holders** currently hold a role. **Prev holders** had their role revoked.

### ⛔ `0x038989cBB1710C72b9920Dc4Fa529158f463e72c` — EOA [ACTIVE HOLDER]

- **OFAC**: Armando de Jesus OJEDA AVILES (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x04DBA1194ee10112fE6C3207C0687DEf0e78baCf` — EOA [ACTIVE HOLDER]

- **OFAC**: Alex Adrianus Martinus PEIJNENBURG (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x08723392Ed15743cc38513C4925f5e6be5c17243` — EOA [ACTIVE HOLDER]

- **OFAC**: LAZARUS GROUP (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x08b2eFdcdB8822EfE5ad0Eae55517cf5DC544251` — EOA [ACTIVE HOLDER]

- **OFAC**: Alex Adrianus Martinus PEIJNENBURG (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x0931cA4D13BB4ba75D9B7132AB690265D749a5E7` — EOA [ACTIVE HOLDER]

- **OFAC**: CRYPTEX (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x098B716B8Aaf21512996dC57EB0615e2383E2f96` — EOA [ACTIVE HOLDER]

- **OFAC**: LAZARUS GROUP (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x0Ee5067b06776A89CcC7dC8Ee369984AD7Db5e06` — EOA [ACTIVE HOLDER]

- **OFAC**: Alex Adrianus Martinus PEIJNENBURG (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x14779CEC0B117d5194c750C55Ea1f42086631964` — EOA [ACTIVE HOLDER]

- **OFAC**: Armando de Jesus OJEDA AVILES (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x175d44451403Edf28469dF03A9280c1197ADb92c` — EOA [ACTIVE HOLDER]

- **OFAC**: GAZA NOW (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x1967D8Af5Bd86A497fb3DD7899A020e47560dAAF` — EOA [ACTIVE HOLDER]

- **OFAC**: Matthew Simon GRIMM (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x1999EF52700c34De7EC2b68a28aAFB37db0C5ade` — EOA (EIP-7702 → 0x893B6124…) [ACTIVE HOLDER]

- **OFAC**: Khadzhi Murat Dalgatovich MAGOMEDOV (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x19Aa5Fe80D33a56D56c78e82eA5E50E5d80b4Dff` — EOA [ACTIVE HOLDER]

- **OFAC**: SUEX OTC, S.R.O. (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x19F8f2B0915Daa12a3f5C9CF01dF9E24D53794F7` — EOA [ACTIVE HOLDER]

- **OFAC**: OKO DESIGN BUREAU (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x1da5821544e25c636c1417Ba96Ade4Cf6D2f9B5A` — UserWallet [ACTIVE HOLDER]

- **OFAC**: SECONDEYE SOLUTION (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x21B8d56BDA776bbE68655A16895afd96F5534feD` — EOA [ACTIVE HOLDER]

- **OFAC**: GAZA NOW (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x2f389cE8bD8ff92De3402FFCe4691d17fC4f6535` — EOA [ACTIVE HOLDER]

- **OFAC**: SUEX OTC, S.R.O. (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x308eD4B7b49797e1A98D3818bFF6fe5385410370` — EOA [ACTIVE HOLDER]

- **OFAC**: SUEX OTC, S.R.O. (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x32dA24Ca413F3E7B53145D4737e172C3bdF81e3e` — EOA [ACTIVE HOLDER]

- **OFAC**: Armando de Jesus OJEDA AVILES (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x35fB6f6DB4fb05e6A4cE86f2C93691425626d4b1` — EOA [ACTIVE HOLDER]

- **OFAC**: LAZARUS GROUP (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x38735f03b30FbC022DdD06ABED01F0Ca823C6a94` — EOA [ACTIVE HOLDER]

- **OFAC**: John Desmond HANAFIN (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x39D908dac893CBCB53Cc86e0ECc369aA4DeF1A29` — EOA [ACTIVE HOLDER]

- **OFAC**: Jonatan ZIMENKOV (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x3AD9dB589d201A710Ed237c829c7860Ba86510Fc` — EOA [ACTIVE HOLDER]

- **OFAC**: TASK FORCE RUSICH (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x3CBdeD43EFdAf0FC77b9C55F6fC9988fCC9b757d` — EOA [ACTIVE HOLDER]

- **OFAC**: SOUTHFRONT (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x3Cffd56B47B7b41c56258D9C7731ABaDc360E073` — EOA [ACTIVE HOLDER]

- **OFAC**: LAZARUS GROUP (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x3e37627dEAA754090fBFbb8bd226c1CE66D255e9` — EOA [ACTIVE HOLDER]

- **OFAC**: LAZARUS GROUP (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x43fa21d92141BA9db43052492E0DeEE5aa5f0A93` — EOA [ACTIVE HOLDER]

- **OFAC**: Roman SEMENOV (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x48549A34AE37b12F6a30566245176994e17C6b4A` — EOA [ACTIVE HOLDER]

- **OFAC**: CHATEX (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x4F428c11Dc82388fa5136D636e613ad923Eb700B` — EOA [ACTIVE HOLDER]

- **OFAC**: Armando de Jesus OJEDA AVILES (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x4F47Bc496083C727c5fbe3CE9CDf2B0f6496270c` — EOA [ACTIVE HOLDER]

- **OFAC**: Hyon Sop SIM (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x502371699497d08D5339c870851898D6D72521Dd` — EOA [ACTIVE HOLDER]

- **OFAC**: Alex Adrianus Martinus PEIJNENBURG (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x530A64c0Ce595026a4A556b703644228179E2d57` — EOA [ACTIVE HOLDER]

- **OFAC**: Xingbiao SHEN (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x53b6936513e738f44FB50d2b9476730C0Ab3Bfc1` — EOA [ACTIVE HOLDER]

- **OFAC**: LAZARUS GROUP (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x5512d943eD1f7c8a43F3435C85F7aB68b30121b0` — EOA [ACTIVE HOLDER]

- **OFAC**: CHATEX (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x5A14E72060c11313E38738009254a90968F58f51` — EOA [ACTIVE HOLDER]

- **OFAC**: Alex Adrianus Martinus PEIJNENBURG (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x5A7a51bFb49F190e5A6060a5bc6052Ac14a3b59f` — Gnosis Safe 2/6 [ACTIVE HOLDER]

- **OFAC**: Roman SEMENOV (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x5f48C2A71B2CC96e3F0CCae4E39318Ff0dc375b2` — Vesting [ACTIVE HOLDER]

- **OFAC**: Roman SEMENOV (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x67d40EE1A85bf4a4Bb7Ffae16De985e8427B6b45` — EOA [ACTIVE HOLDER]

- **OFAC**: CHATEX (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x6Be0aE71e6c41f2f9D0D1A3B8d0f75E6f6A0b46e` — EOA [ACTIVE HOLDER]

- **OFAC**: Roman SEMENOV (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x6F1cA141A28907F78Ebaa64fb83A9088b02A8352` — EOA [ACTIVE HOLDER]

- **OFAC**: CHATEX (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x72a5843cc08275C8171E582972Aa4fDa8C397B2A` — EOA [ACTIVE HOLDER]

- **OFAC**: SECONDEYE SOLUTION (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x797d7Ae72EbddCDea2a346c1834E04d1F8dF102b` — EOA [ACTIVE HOLDER]

- **OFAC**: Roman SEMENOV (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x7Db418b5D567A4e0E8c59Ad71BE1FcE48f3E6107` — UserWallet [ACTIVE HOLDER]

- **OFAC**: SECONDEYE SOLUTION (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x7F19720A857F834887FC9A7bC0a0fBe7Fc7f8102` — EOA [ACTIVE HOLDER]

- **OFAC**: SECONDEYE SOLUTION (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x7F367cC41522cE07553e823bf3be79A889DEbe1B` — EOA [ACTIVE HOLDER]

- **OFAC**: Danil POTEKHIN (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x7FF9cFad3877F21d41Da833E2F775dB0569eE3D9` — EOA [ACTIVE HOLDER]

- **OFAC**: GARANTEX EUROPE OU (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x83E5bC4Ffa856BB84Bb88581f5Dd62A433A25e0D` — EOA [ACTIVE HOLDER]

- **OFAC**: Alex Adrianus Martinus PEIJNENBURG (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x8576aCC5C05D6Ce88f4e49bf65BdF0C62F91353C` — PoloniexDeposit [ACTIVE HOLDER]

- **OFAC**: Anton Nikolaeyvich ANDREYEV (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x901bb9583b24D97e995513C6778dc6888AB6870e` — PoloniexDeposit [ACTIVE HOLDER]

- **OFAC**: Artem Mikhaylovich LIFSHITS (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x931546D9e66836AbF687d2bc64B30407bAc8C568` — EOA [ACTIVE HOLDER]

- **OFAC**: Roman SEMENOV (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x961C5Be54a2ffC17CF4Cb021d863c42daCd47Fc1` — EOA [ACTIVE HOLDER]

- **OFAC**: Wei ZHANG (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x97B1043ABD9E6FC31681635166d430a458D14F9C` — EOA [ACTIVE HOLDER]

- **OFAC**: Sang Man KIM (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x983a81ca6FB1e441266D2FbcB7D8E530AC2E05A2` — EOA [ACTIVE HOLDER]

- **OFAC**: VALERIAN LABS, INC. (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x9Be599d7867f5E1a2D7Ec6dB9710dF2b98A15573` — EOA [ACTIVE HOLDER]

- **OFAC**: AMNOKGANG TECHNOLOGY DEVELOPMENT COMPANY (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x9C2Bc757B66F24D60F016B6237F8CdD414a879Fa` — EOA [ACTIVE HOLDER]

- **OFAC**: Mario Alberto JIMENEZ CASTRO (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0x9F4cda013E354b8fC285BF4b9A60460cEe7f7Ea9` — EOA [ACTIVE HOLDER]

- **OFAC**: SOUTHFRONT (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0xA7e5d5A720f06526557c513402f2e6B5fA20b008` — EOA [ACTIVE HOLDER]

- **OFAC**: Artem Mikhaylovich LIFSHITS (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0xC455f7fd3e0e12afd51fba5c106909934D8A0e4a` — EOA [ACTIVE HOLDER]

- **OFAC**: CHATEX (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0xD0975B32cEa532eaDDdFC9c60481976e39dB3472` — EOA [ACTIVE HOLDER]

- **OFAC**: Matthew Simon GRIMM (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0xE1D865c3D669dCc8c57c8D023140CB204e672ee4` — EOA [ACTIVE HOLDER]

- **OFAC**: Yunhe WANG (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0xE950DC316b836e4EeFb8308bf32Bf7C72a1358FF` — EOA [ACTIVE HOLDER]

- **OFAC**: GAZA NOW (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0xEFE301d259F525cA1ba74A7977b80D5b060B3ccA` — EOA [ACTIVE HOLDER]

- **OFAC**: Alex Adrianus Martinus PEIJNENBURG (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0xF2235D55b2950a0B1317469d72d07Ae65b2e27CB` — EOA [ACTIVE HOLDER]

- **OFAC**: Armando de Jesus OJEDA AVILES (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0xF7B31119c2682c88d88D455dBb9d5932c65Cf1bE` — EOA [ACTIVE HOLDER]

- **OFAC**: LAZARUS GROUP (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0xFAC583C0cF07Ea434052c49115a4682172aB6b4F` — EOA [ACTIVE HOLDER]

- **OFAC**: Mingming WANG (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0xa0e1c89Ef1a489c9C7dE96311eD5Ce5D32c20E4B` — EOA [ACTIVE HOLDER]

- **OFAC**: LAZARUS GROUP (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0xaC4cC4B68ea24BbFAAC8fD127B67Ed445ACcCE22` — EOA [ACTIVE HOLDER]

- **OFAC**: Rodrigo ALARCON PALOMARES (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0xb6f5ec1A0a9cd1526536D3F0426c429529471F40` — EOA [ACTIVE HOLDER]

- **OFAC**: Sang Man KIM (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0xc2a3829F459B3Edd87791c74cD45402BA0a20Be3` — EOA [ACTIVE HOLDER]

- **OFAC**: TASK FORCE RUSICH (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0xd5ED34b52AC4ab84d8FA8A231a3218bbF01Ed510` — EOA [ACTIVE HOLDER]

- **OFAC**: FUNNULL TECHNOLOGY INC (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0xd882cFc20F52f2599D84b8e8D58C7FB62cfE344b` — EOA [ACTIVE HOLDER]

- **OFAC**: Dmitrii KARASAVIDI (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0xdcbEfFBECcE100cCE9E4b153C4e15cB885643193` — EOA [ACTIVE HOLDER]

- **OFAC**: Roman SEMENOV (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0xe7aa314c77F4233C18C6CC84384A9247c0cf367B` — EOA [ACTIVE HOLDER]

- **OFAC**: SUEX OTC, S.R.O. (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0xeD6e0A7e4Ac94D976eeBfB82ccf777A3c6baD921` — EOA [ACTIVE HOLDER]

- **OFAC**: Roman SEMENOV (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE` via Gnosis Safe 2/6; StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0xf3701F445b6BDaFeDbcA97D1e477357839e4120D` — EOA [ACTIVE HOLDER]

- **OFAC**: Ivan Gennadievich KONDRATIEV (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_

### ⛔ `0xfEC8A60023265364D066a1212fDE3930F6Ae8da7` — EOA [ACTIVE HOLDER]

- **OFAC**: Yevgeniy Igorevich POLYANIN (sanctions)

_Seen in: StakedUSDeV2 / `FULL_RESTRICTED_STAKER_ROLE`_


---
## EOA Exposure Summary

The following roles are held by EOAs:

- **StakedUSDeV2** → `BLACKLIST_MANAGER_ROLE` held by EOA `0x21F9236e8EE76474284FE8cdE6EcE6c8D19D781e`
  Functions: `addToBlacklist(address target, bool isFullBlacklisting)`, `removeFromBlacklist(address target, bool isFullBlacklisting)`
- **StakedUSDeV2** → `BLACKLIST_MANAGER_ROLE` held by EOA `0x49e9f81A5cE0d492799c14049aEF12Df7BC955fE`
  Functions: `addToBlacklist(address target, bool isFullBlacklisting)`, `removeFromBlacklist(address target, bool isFullBlacklisting)`
- **EthenaTimelockController** → `EXECUTOR_ROLE` held by EOA `0x352040dC5F272563A2d6e0eF7ABcd567A7440E8f`
  Functions: `execute(address target, uint256 value, bytes calldata payload, bytes32 predecessor, bytes32 salt)`, `executeBatch(address[] calldata targets, uint256[] calldata values, bytes[] calldata payloads, bytes32 predecessor, bytes32 salt)`
- **StakingRewardsDistributor** → `operator()` held by EOA `0xe3880B792F6F0f8795CbAACd92E7Ca78F5d3646e`
  Functions: `transferInRewards(uint256 _rewardsAmount)`

---
## ✅ Scan Integrity

No issues detected. All block ranges covered, source and ABI resolved for all contracts.
