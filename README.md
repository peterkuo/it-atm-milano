# Milan ATM Pass & 730 Tax Credit Calculator (`it-atm-milano`)

Compare 4 pure commuter strategies for Milan ATM travel: Single Tickets (€2.20, STIBM Mi1–Mi3), Carnet 10 (€19.50, STIBM Mi1–Mi3), Monthly Urbano (€39.00 / €22.00 Under 27 / €32.50 Senior 65+, valid within **Comune di Milano**), and Annual Urbano (€330.00 / €200.00 / €300.00, 12 consecutive calendar months / 365–366 days within **Comune di Milano**) alongside Italy's Modello 730 19% IRPEF public transport pass tax credit (`Art. 15, c. 1, lett. i-decies TUIR`, up to €250/year = max €47.50). Full STIBM Mi1–Mi3 ordinary passes cost €50/mo or €460/yr (excluded).

- **Class**: `(A)` regional statutory calculator (`data-region="IT"`, `IT-25`, `Europe/Rome`, `EUR`, `moneyDigits: 2`, UI `[it, en]` + 18-language `tools/directory-names.json`)
- **Arithmetic**: Exact `BigInt` EUR cents (`HALF_UP` / `CEIL`) via `calculator-kit` + `calc-descriptor.js`; both Monthly and Annual break-even trip thresholds are computed net of the active 730 tax credit.
- **Privacy**: 100% client-side, default-deny Share (`privacy.share: "none"` + opt-in `#shareIncludeScenarioBtn`)
- **Official Sources**:
  - ATM Milano Biglietti (STIBM Mi1–Mi3) & Abbonamenti Urbano (Comune di Milano), effective `2023-01-09` (unchanged 2025/2026): `https://www.atm.it/it/ViaggiaConNoi/Biglietti/Pagine/Tipologie.aspx`, `https://www.atm.it/it/ViaggiaConNoi/Abbonamenti/Pagine/Tipologie.aspx`
  - Agenzia delle Entrate (`Art. 15, c. 1, lett. i-decies`, `Art. 15, c. 3-bis` €120k–€240k phase-out, & `Art. 16-ter TUIR` > €75k overall cap): `https://www.agenziaentrate.gov.it/portale/web/guest/schede/agevolazioni/detrazione-spese-per-l-acquisto-di-abbonamenti-ai-servizi-di-trasporto-pubblico`
