# Handoff (`it-atm-milano`)

- **Release**: `v001 · Beta`
- **Status**: Codex Round-2 audited (`97/100 PASS: 0 P0 / 0 P1`, 17/17 Oracles + 72/72 break-even checks), committed locally on `main`, registered in Local `catalog.mjs`, and unlocked for standing GH Publisher (`GH 發布員`).
- **Test Profile**: [tools/test-profile.json](../tools/test-profile.json) (`status: "confirmed"`, `checkedVersion: "v001"`).
- **Region & Law Metadata**: `IT` / `IT-25` (`Europe/Rome`), `effectiveFrom: 2023-01-09`, `effectiveTo: 2026-12-31`, `reviewDue: 2026-12-31`.
- **Official Fares Verified (ATM Milano)**:
  - **STIBM Mi1–Mi3 Tickets**: Biglietto ordinario 90 min `€2.20`, Carnet 10 viaggi `€19.50`
  - **Urbano Passes (Comune di Milano strictly; full STIBM Mi1–Mi3 ordinary pass is `€50/mo` / `€460/yr`)**:
    - Mensile Urbano: Ordinario `€39.00` / Under 27 (`< 27`, students & workers, or Under 30 ISEE `< €28,000`) `€22.00` / Senior 65+ Ordinario `€32.50`
    - Annuale Urbano (12 consecutive calendar months / 365–366 days): Ordinario `€330.00` / Under 27 `€200.00` / Senior 65+ Ordinario `€300.00`
  - **Modello 730 IRPEF 19% deduction (`Art. 15, c. 1, lett. i-decies TUIR`)**: 19% up to `€250.00/yr` (max `€47.50`) on Monthly/Annual passes ONLY (ineligible on singles/carnets), traceable payment required, with `Art. 16-ter TUIR` (`> €75,000` cap) and `Art. 15, c. 3-bis TUIR` (`€120,000–€240,000` phase-out) disclosed.
- **Verification**:
  - `upgrade-fleet.mjs --apps it-atm-milano --rebuild-offline --verify --smoke` (17 Oracles + 8 R230 probes)
  - `node --test tools/verify.mjs`
  - `test-profile.mjs . --require-confirmed`
  - `stability-lint.mjs . --strict` & `stability-smoke.mjs .`
  - 4 Chrome CDP screenshots inspected (`desktop`, `mobile`, `print`, `offline`).
