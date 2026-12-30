'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "it-atm-milano",
  "revision": "1.0.0",
  "mode": "production",
  "templates": [
    "E",
    "F"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "IT",
    "jurisdiction": "IT-25",
    "taxYear": 2026,
    "effectiveFrom": "2023-01-09",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2026-12-31",
    "authority": "ATM (Azienda Trasporti Milanesi S.p.A.) & Agenzia delle Entrate",
    "officialUrl": "https://www.atm.it/it/ViaggiaConNoi/Abbonamenti/Pagine/Tipologie.aspx",
    "checkedAt": "2026-12-30",
    "timeZone": "Europe/Rome",
    "sources": [
      "ATM Milano tariffe urbane in vigore dal 2023-01-09 (confermate per 2025/2026): Biglietto ordinario 90 min €2,20 e Carnet 10 viaggi €19,50 (validi nell'area STIBM Mi1–Mi3); Abbonamento Mensile Urbano (valido nel solo Comune di Milano) Ordinario €39,00, Under 27 (< 27 anni, studenti e lavoratori, o Under 30 con ISEE < €28.000) €22,00, Senior 65+ Ordinario €32,50; Abbonamento Annuale Urbano (Comune di Milano, 12 mesi solari / 365–366 giorni) Ordinario €330,00, Under 27 €200,00, Senior 65+ Ordinario €300,00. Nota: l'abbonamento STIBM esteso Mi1–Mi3 costa €50,00/mese o €460,00/anno (https://www.atm.it/it/ViaggiaConNoi/Biglietti/Pagine/Tipologie.aspx e https://www.atm.it/it/ViaggiaConNoi/Abbonamenti/Pagine/Tipologie.aspx).",
      "Agenzia delle Entrate — Detrazione IRPEF 19% per abbonamenti al trasporto pubblico locale, regionale e interregionale (Art. 15, c. 1, lett. i-decies TUIR): 19% su una spesa annua massima di €250,00 (= detrazione massima €47,50 per contribuente), valida esclusivamente per abbonamenti (mensili e annuali), esclusi biglietti singoli e carnet 10 viaggi; richiede pagamento tracciabile, capienza IRPEF e principio di cassa (Modello 730 righi E8–E10 codice 40). Per redditi complessivi superiori a €75.000 si applica il tetto globale Art. 16-ter TUIR (Legge di Bilancio 2025/2026); la detrazione al 19% si riduce progressivamente oltre €120.000 fino ad azzerarsi a €240.000 (Art. 15, c. 3-bis TUIR) (https://www.agenziaentrate.gov.it/portale/web/guest/schede/agevolazioni/detrazione-spese-per-l-acquisto-di-abbonamenti-ai-servizi-di-trasporto-pubblico)."
    ],
    "exclusions": [
      "Confronta 4 strategie pure per spostamenti nel Comune di Milano: Biglietto ordinario 90 min (Mi1–Mi3), Carnet 10 viaggi (Mi1–Mi3), Abbonamento Mensile Urbano e Annuale Urbano (validi nel solo Comune di Milano). Esclude strategie miste (es. 1 Carnet 10 + biglietti singoli residui: 11 viaggi = €21,70, meno di 2 Carnet o 11 singoli), abbonamenti STIBM Mi1–Mi3 (€50/mese, €460/anno) e Mi4–Mi9, giornaliero (€7,60), 3 giorni (€15,50), Senior Off-Peak (€16/mese o €170/anno, restrizione feriale dopo le 9:30 solo su metro/Trenord, superficie sempre valida), abbonamento mensile residenti Città Metropolitana (€30/mese), sconti ISEE < €16.000, tessera ATM (€10) e welfare aziendale."
    ],
    "assumptions": [
      "Tutti gli importi sono calcolati esattamente in centesimi di euro (EUR, BigInt, 1 € = 100 centesimi, arrotondamento HALF_UP/CEIL). Ogni giorno di spostamento equivale a 2 viaggi (andata e ritorno). I viaggi annui usano la base stimata di 30 giorni/mese in un unico passo di arrotondamento: round_half_up(viaggi settimanali × mesi attivi × 30 / 7) + mesi attivi × viaggi extra. Si noti che 12 × 30 giorni = 360 giorni è una base di stima, mentre l'Annuale Urbano copre 12 mesi solari consecutivi (365/366 giorni) e il Mensile vale per mese solare. Il costo Carnet 10 confronta carnet interi ceil(viaggi annui / 10) × €19,50. Le soglie di pareggio Mensile e Annuale sono entrambe calcolate al netto della detrazione 730 attiva (19% su max €250/anno = €47,50 solo su abbonamenti, assumendo pagamento tracciabile, capienza IRPEF e reddito complessivo ≤ €75.000)."
    ]
  },
  "ruleSets": [
    {
      "id": "it-atm-milano-2023-2026",
      "from": "2023-01-09",
      "toExclusive": "2027-01-01",
      "paramsRef": "atm2026"
    }
  ],
  "format": {
    "currency": "EUR",
    "moneyDigits": 2,
    "decimal": ",",
    "group": ".",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "fareTier",
      "type": "enum",
      "options": [
        "ordinary",
        "under27",
        "senior"
      ],
      "default": "ordinary",
      "privacy": "public",
      "required": true
    },
    {
      "id": "applyTaxCredit730",
      "type": "enum",
      "options": [
        "yes",
        "no"
      ],
      "default": "yes",
      "privacy": "public",
      "required": true
    },
    {
      "id": "activeMonths",
      "type": "integer",
      "min": "1",
      "max": "12",
      "default": "11",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "weekdayDays",
      "type": "integer",
      "min": "0",
      "max": "5",
      "default": "4",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "weekendDays",
      "type": "integer",
      "min": "0",
      "max": "2",
      "default": "1",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "extraTripsPerMonth",
      "type": "integer",
      "min": "0",
      "max": "40",
      "default": "2",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "occasional-carnet",
      "kind": "synthetic",
      "values": {
        "fareTier": "ordinary",
        "applyTaxCredit730": "yes",
        "activeMonths": "11",
        "weekdayDays": "1",
        "weekendDays": "0",
        "extraTripsPerMonth": "2"
      }
    },
    {
      "id": "hybrid-monthly",
      "kind": "synthetic",
      "values": {
        "fareTier": "ordinary",
        "applyTaxCredit730": "yes",
        "activeMonths": "7",
        "weekdayDays": "3",
        "weekendDays": "0",
        "extraTripsPerMonth": "2"
      }
    },
    {
      "id": "fulltime-annual",
      "kind": "synthetic",
      "values": {
        "fareTier": "ordinary",
        "applyTaxCredit730": "yes",
        "activeMonths": "11",
        "weekdayDays": "4",
        "weekendDays": "1",
        "extraTripsPerMonth": "2"
      }
    },
    {
      "id": "under27-annual",
      "kind": "synthetic",
      "values": {
        "fareTier": "under27",
        "applyTaxCredit730": "yes",
        "activeMonths": "10",
        "weekdayDays": "4",
        "weekendDays": "1",
        "extraTripsPerMonth": "4"
      }
    }
  ],
  "params": {
    "atm2026": {
      "minActiveMonths": "1",
      "maxActiveMonths": "12",
      "maxWeekdayDays": "5",
      "maxWeekendDays": "2",
      "maxExtraTrips": "40",
      "taxCreditCapCents": "25000",
      "taxCreditLookup": {
        "yes": {
          "ratePct": "19"
        },
        "no": {
          "ratePct": "0"
        }
      },
      "tariffs": {
        "ordinary": {
          "singleCents": "220",
          "carnetCents": "1950",
          "monthlyCents": "3900",
          "annualCents": "33000"
        },
        "under27": {
          "singleCents": "220",
          "carnetCents": "1950",
          "monthlyCents": "2200",
          "annualCents": "20000"
        },
        "senior": {
          "singleCents": "220",
          "carnetCents": "1950",
          "monthlyCents": "3250",
          "annualCents": "30000"
        }
      }
    }
  },
  "nodes": [
    {
      "id": "checkedActiveMonths",
      "op": "round.clamp",
      "args": [
        "$in.activeMonths"
      ],
      "hardMin": "$p.minActiveMonths",
      "hardMax": "$p.maxActiveMonths",
      "errorField": "activeMonths"
    },
    {
      "id": "checkedWeekdayDays",
      "op": "round.clamp",
      "args": [
        "$in.weekdayDays"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxWeekdayDays",
      "errorField": "weekdayDays"
    },
    {
      "id": "checkedWeekendDays",
      "op": "round.clamp",
      "args": [
        "$in.weekendDays"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxWeekendDays",
      "errorField": "weekendDays"
    },
    {
      "id": "checkedExtraTrips",
      "op": "round.clamp",
      "args": [
        "$in.extraTripsPerMonth"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxExtraTrips",
      "errorField": "extraTripsPerMonth"
    },
    {
      "id": "taxCreditRatePct",
      "op": "lookup.exact",
      "args": [
        "$p.taxCreditLookup",
        "$in.applyTaxCredit730"
      ],
      "field": "ratePct"
    },
    {
      "id": "singleFareCents",
      "op": "lookup.exact",
      "args": [
        "$p.tariffs",
        "$in.fareTier"
      ],
      "field": "singleCents"
    },
    {
      "id": "carnetFareCents",
      "op": "lookup.exact",
      "args": [
        "$p.tariffs",
        "$in.fareTier"
      ],
      "field": "carnetCents"
    },
    {
      "id": "monthlyFareCents",
      "op": "lookup.exact",
      "args": [
        "$p.tariffs",
        "$in.fareTier"
      ],
      "field": "monthlyCents"
    },
    {
      "id": "annualFareCents",
      "op": "lookup.exact",
      "args": [
        "$p.tariffs",
        "$in.fareTier"
      ],
      "field": "annualCents"
    },
    {
      "id": "weeklyCommuteDays",
      "op": "math.add",
      "args": [
        "$n.checkedWeekdayDays",
        "$n.checkedWeekendDays"
      ]
    },
    {
      "id": "weeklyCommuteTrips",
      "op": "math.mul",
      "args": [
        "$n.weeklyCommuteDays",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "commuteTripsPer30d",
      "op": "math.mulDivRound",
      "args": [
        "$n.weeklyCommuteTrips",
        {
          "int": "30"
        },
        {
          "int": "7"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "totalTripsPerActiveMonth",
      "op": "math.add",
      "args": [
        "$n.commuteTripsPer30d",
        "$n.checkedExtraTrips"
      ]
    },
    {
      "id": "activeDaysTotal",
      "op": "math.mul",
      "args": [
        "$n.checkedActiveMonths",
        {
          "int": "30"
        }
      ]
    },
    {
      "id": "annualCommuteTrips",
      "op": "math.mulDivRound",
      "args": [
        "$n.weeklyCommuteTrips",
        "$n.activeDaysTotal",
        {
          "int": "7"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "annualExtraTrips",
      "op": "math.mul",
      "args": [
        "$n.checkedExtraTrips",
        "$n.checkedActiveMonths"
      ]
    },
    {
      "id": "totalAnnualTrips",
      "op": "math.add",
      "args": [
        "$n.annualCommuteTrips",
        "$n.annualExtraTrips"
      ]
    },
    {
      "id": "singleTotalCents",
      "op": "math.mul",
      "args": [
        "$n.totalAnnualTrips",
        "$n.singleFareCents"
      ]
    },
    {
      "id": "carnetCount",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalAnnualTrips",
        {
          "int": "1"
        },
        {
          "int": "10"
        }
      ],
      "rounding": "CEIL"
    },
    {
      "id": "carnetTotalCents",
      "op": "math.mul",
      "args": [
        "$n.carnetCount",
        "$n.carnetFareCents"
      ]
    },
    {
      "id": "monthlyCount",
      "op": "math.add",
      "args": [
        "$n.checkedActiveMonths",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "monthlyGrossCents",
      "op": "math.mul",
      "args": [
        "$n.monthlyCount",
        "$n.monthlyFareCents"
      ]
    },
    {
      "id": "monthlyEligibleCents",
      "op": "math.min",
      "args": [
        "$n.monthlyGrossCents",
        "$p.taxCreditCapCents"
      ]
    },
    {
      "id": "monthlyTaxCreditCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.monthlyEligibleCents",
        "$n.taxCreditRatePct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "monthlyNetCents",
      "op": "math.sub",
      "args": [
        "$n.monthlyGrossCents",
        "$n.monthlyTaxCreditCents"
      ]
    },
    {
      "id": "annualGrossCents",
      "op": "math.add",
      "args": [
        "$n.annualFareCents",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "annualEligibleCents",
      "op": "math.min",
      "args": [
        "$n.annualGrossCents",
        "$p.taxCreditCapCents"
      ]
    },
    {
      "id": "annualTaxCreditCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualEligibleCents",
        "$n.taxCreditRatePct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "annualNetCents",
      "op": "math.sub",
      "args": [
        "$n.annualGrossCents",
        "$n.annualTaxCreditCents"
      ]
    },
    {
      "id": "minSingleCarnet",
      "op": "math.min",
      "args": [
        "$n.singleTotalCents",
        "$n.carnetTotalCents"
      ]
    },
    {
      "id": "minMonthlyAnnual",
      "op": "math.min",
      "args": [
        "$n.monthlyNetCents",
        "$n.annualNetCents"
      ]
    },
    {
      "id": "bestCostCents",
      "op": "math.min",
      "args": [
        "$n.minSingleCarnet",
        "$n.minMonthlyAnnual"
      ]
    },
    {
      "id": "singleIsBest",
      "op": "logic.eq",
      "args": [
        "$n.singleTotalCents",
        "$n.bestCostCents"
      ]
    },
    {
      "id": "carnetIsBest",
      "op": "logic.eq",
      "args": [
        "$n.carnetTotalCents",
        "$n.bestCostCents"
      ]
    },
    {
      "id": "monthlyIsBest",
      "op": "logic.eq",
      "args": [
        "$n.monthlyNetCents",
        "$n.bestCostCents"
      ]
    },
    {
      "id": "codeMonthlyOrAnnual",
      "op": "logic.if",
      "args": [
        "$n.monthlyIsBest",
        {
          "int": "2"
        },
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "codeCarnetOrPass",
      "op": "logic.if",
      "args": [
        "$n.carnetIsBest",
        {
          "int": "1"
        },
        "$n.codeMonthlyOrAnnual"
      ]
    },
    {
      "id": "cheapestOptionCode",
      "op": "logic.if",
      "args": [
        "$n.singleIsBest",
        {
          "int": "0"
        },
        "$n.codeCarnetOrPass"
      ]
    },
    {
      "id": "creditMonthlyOrAnnual",
      "op": "logic.if",
      "args": [
        "$n.monthlyIsBest",
        "$n.monthlyTaxCreditCents",
        "$n.annualTaxCreditCents"
      ]
    },
    {
      "id": "creditCarnetOrPass",
      "op": "logic.if",
      "args": [
        "$n.carnetIsBest",
        {
          "int": "0"
        },
        "$n.creditMonthlyOrAnnual"
      ]
    },
    {
      "id": "winnerTaxCreditCents",
      "op": "logic.if",
      "args": [
        "$n.singleIsBest",
        {
          "int": "0"
        },
        "$n.creditCarnetOrPass"
      ]
    },
    {
      "id": "minWithoutSingle",
      "op": "math.min",
      "args": [
        "$n.carnetTotalCents",
        "$n.minMonthlyAnnual"
      ]
    },
    {
      "id": "minWithoutCarnet",
      "op": "math.min",
      "args": [
        "$n.singleTotalCents",
        "$n.minMonthlyAnnual"
      ]
    },
    {
      "id": "minWithoutMonthly",
      "op": "math.min",
      "args": [
        "$n.minSingleCarnet",
        "$n.annualNetCents"
      ]
    },
    {
      "id": "minWithoutAnnual",
      "op": "math.min",
      "args": [
        "$n.minSingleCarnet",
        "$n.monthlyNetCents"
      ]
    },
    {
      "id": "secondMonthlyOrAnnual",
      "op": "logic.if",
      "args": [
        "$n.monthlyIsBest",
        "$n.minWithoutMonthly",
        "$n.minWithoutAnnual"
      ]
    },
    {
      "id": "secondCarnetOrPass",
      "op": "logic.if",
      "args": [
        "$n.carnetIsBest",
        "$n.minWithoutCarnet",
        "$n.secondMonthlyOrAnnual"
      ]
    },
    {
      "id": "secondBestCostCents",
      "op": "logic.if",
      "args": [
        "$n.singleIsBest",
        "$n.minWithoutSingle",
        "$n.secondCarnetOrPass"
      ]
    },
    {
      "id": "savingsVsNextBestCents",
      "op": "math.sub",
      "args": [
        "$n.secondBestCostCents",
        "$n.bestCostCents"
      ]
    },
    {
      "id": "savingsVsSingleCents",
      "op": "math.sub",
      "args": [
        "$n.singleTotalCents",
        "$n.bestCostCents"
      ]
    },
    {
      "id": "effectiveMonthlyCostCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.bestCostCents",
        {
          "int": "1"
        },
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "monthlyBreakEvenDenomCents",
      "op": "math.mul",
      "args": [
        "$n.checkedActiveMonths",
        "$n.singleFareCents"
      ]
    },
    {
      "id": "breakEvenSingleVsMonthlyTrips",
      "op": "math.mulDivRound",
      "args": [
        "$n.monthlyNetCents",
        {
          "int": "1"
        },
        "$n.monthlyBreakEvenDenomCents"
      ],
      "rounding": "CEIL"
    },
    {
      "id": "breakEvenSingleVsAnnualTrips",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualNetCents",
        {
          "int": "1"
        },
        "$n.singleFareCents"
      ],
      "rounding": "CEIL"
    }
  ],
  "outputs": [
    {
      "id": "singleFareCents",
      "ref": "$n.singleFareCents",
      "type": "money"
    },
    {
      "id": "carnetFareCents",
      "ref": "$n.carnetFareCents",
      "type": "money"
    },
    {
      "id": "monthlyFareCents",
      "ref": "$n.monthlyFareCents",
      "type": "money"
    },
    {
      "id": "annualFareCents",
      "ref": "$n.annualFareCents",
      "type": "money"
    },
    {
      "id": "weeklyCommuteDays",
      "ref": "$n.weeklyCommuteDays",
      "type": "integer"
    },
    {
      "id": "commuteTripsPer30d",
      "ref": "$n.commuteTripsPer30d",
      "type": "integer"
    },
    {
      "id": "totalTripsPerActiveMonth",
      "ref": "$n.totalTripsPerActiveMonth",
      "type": "integer"
    },
    {
      "id": "totalAnnualTrips",
      "ref": "$n.totalAnnualTrips",
      "type": "integer"
    },
    {
      "id": "singleTotalCents",
      "ref": "$n.singleTotalCents",
      "type": "money"
    },
    {
      "id": "carnetCount",
      "ref": "$n.carnetCount",
      "type": "integer"
    },
    {
      "id": "carnetTotalCents",
      "ref": "$n.carnetTotalCents",
      "type": "money"
    },
    {
      "id": "monthlyCount",
      "ref": "$n.monthlyCount",
      "type": "integer"
    },
    {
      "id": "monthlyGrossCents",
      "ref": "$n.monthlyGrossCents",
      "type": "money"
    },
    {
      "id": "monthlyTaxCreditCents",
      "ref": "$n.monthlyTaxCreditCents",
      "type": "money"
    },
    {
      "id": "monthlyNetCents",
      "ref": "$n.monthlyNetCents",
      "type": "money"
    },
    {
      "id": "annualGrossCents",
      "ref": "$n.annualGrossCents",
      "type": "money"
    },
    {
      "id": "annualTaxCreditCents",
      "ref": "$n.annualTaxCreditCents",
      "type": "money"
    },
    {
      "id": "annualNetCents",
      "ref": "$n.annualNetCents",
      "type": "money"
    },
    {
      "id": "cheapestOptionCode",
      "ref": "$n.cheapestOptionCode",
      "type": "integer"
    },
    {
      "id": "bestCostCents",
      "ref": "$n.bestCostCents",
      "type": "money"
    },
    {
      "id": "secondBestCostCents",
      "ref": "$n.secondBestCostCents",
      "type": "money"
    },
    {
      "id": "savingsVsNextBestCents",
      "ref": "$n.savingsVsNextBestCents",
      "type": "money"
    },
    {
      "id": "savingsVsSingleCents",
      "ref": "$n.savingsVsSingleCents",
      "type": "money"
    },
    {
      "id": "winnerTaxCreditCents",
      "ref": "$n.winnerTaxCreditCents",
      "type": "money"
    },
    {
      "id": "effectiveMonthlyCostCents",
      "ref": "$n.effectiveMonthlyCostCents",
      "type": "money"
    },
    {
      "id": "breakEvenSingleVsMonthlyTrips",
      "ref": "$n.breakEvenSingleVsMonthlyTrips",
      "type": "integer"
    },
    {
      "id": "breakEvenSingleVsAnnualTrips",
      "ref": "$n.breakEvenSingleVsAnnualTrips",
      "type": "integer"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "kpi",
        "refs": [
          "bestCostCents",
          "savingsVsNextBestCents",
          "effectiveMonthlyCostCents",
          "winnerTaxCreditCents"
        ]
      },
      {
        "type": "compare"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "result",
      "input",
      "detail"
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "IT-ATM-01-DEFAULT-FULLTIME-11M-ANNUAL-WINS",
      "IT-ATM-02-OCCASIONAL-1WD-CARNET-WINS",
      "IT-ATM-03-HYBRID-7M-MONTHLY-WINS",
      "IT-ATM-04-UNDER27-10M-ANNUAL-PARTIAL-730",
      "IT-ATM-05-SINGLE-8-TRIPS-BEATS-CARNET",
      "IT-ATM-06-CARNET-9-TRIPS-BEATS-SINGLE",
      "IT-ATM-07-ORDINARY-NO-730-11M-ANNUAL",
      "IT-ATM-08-ORDINARY-8M-MONTHLY-VS-ANNUAL-CLIFF",
      "IT-ATM-09-ORDINARY-9M-ANNUAL-BEATS-MONTHLY",
      "IT-ATM-10-SENIOR-11M-ANNUAL-WITH-730",
      "IT-ATM-11-SENIOR-9M-MONTHLY-BEATS-ANNUAL",
      "IT-ATM-12-UNDER27-9M-MONTHLY-BEATS-ANNUAL",
      "IT-ATM-13-ORDINARY-NO-730-1M-20TRIPS-EXACT-TIE",
      "IT-ATM-14-ZERO-TRIPS-BOUNDARY",
      "IT-ATM-15-MAX-BOUNDARY-12M-7DAYS-40EXTRA",
      "IT-ATM-16-SINGLE-ROUNDING-GUARD-12M-1WD-2EXTRA",
      "IT-ATM-17-1M-15TRIPS-730-MONTHLY-NET-BREAKEVEN"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ],
    "print": true,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
