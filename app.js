'use strict';

(() => {
const isNodeCjs = typeof module !== 'undefined' && typeof require === 'function';
const atmCalcMod = isNodeCjs
  ? require('./calc.js')
  : (typeof ItAtmMilanoCalc !== 'undefined' ? ItAtmMilanoCalc : null);

if (!atmCalcMod) {
  throw new Error('ItAtmMilanoCalc (calc.js) must be loaded before app.js');
}

const {
  isLawReviewDue,
  FARE_TIERS,
  TAX_CREDIT_MODES,
  MIN_ACTIVE_MONTHS,
  MAX_ACTIVE_MONTHS,
  MAX_WEEKDAY_DAYS,
  MAX_WEEKEND_DAYS,
  MAX_EXTRA_TRIPS,
  DEFAULT_STATE,
  SCENARIO_PRESETS,
  fmtEurCents,
  parseWholeIntStrict,
  normalizeStateRuntime,
  encodeScenarioHash,
  parseScenarioHash,
  evaluateRuntimeWithDrafts
} = atmCalcMod;

if (typeof document !== 'undefined') {
  const el = id => document.getElementById(id);

  // R266 Guardrail: include traceRuleVal and all derived outputs for atomic retraction on invalid draft.
  const DERIVED_OUTPUT_IDS = Object.freeze([
    'bestCostOut',
    'savingsInlineOut',
    'barSingleVal',
    'barCarnetVal',
    'barMonthlyVal',
    'barAnnualVal',
    'tripsOut',
    'tripsSub',
    'monthlyOut',
    'taxCreditOut',
    'taxCreditSub',
    'breakEvenOut',
    'breakEvenSub',
    'traceRuleVal'
  ]);

  const stateSchema = CalculatorKit.createStrictStateSchema({
    fareTier: { type: 'enum', options: [...FARE_TIERS], default: DEFAULT_STATE.fareTier },
    applyTaxCredit730: { type: 'enum', options: [...TAX_CREDIT_MODES], default: DEFAULT_STATE.applyTaxCredit730 },
    activeMonths: { type: 'int', min: MIN_ACTIVE_MONTHS, max: MAX_ACTIVE_MONTHS, default: DEFAULT_STATE.activeMonths },
    weekdayDays: { type: 'int', min: 0, max: MAX_WEEKDAY_DAYS, default: DEFAULT_STATE.weekdayDays },
    weekendDays: { type: 'int', min: 0, max: MAX_WEEKEND_DAYS, default: DEFAULT_STATE.weekendDays },
    extraTripsPerMonth: { type: 'int', min: 0, max: MAX_EXTRA_TRIPS, default: DEFAULT_STATE.extraTripsPerMonth }
  }, {
    normalizeState: normalizeStateRuntime
  });

  const PRESET_BTN_MAP = [
    ['occasional', 'presetOccasionalBtn'],
    ['hybrid', 'presetHybridBtn'],
    ['fulltime', 'presetFulltimeBtn'],
    ['under27', 'presetUnder27Btn']
  ];

  function detectMatchingPreset(state) {
    for (const [key, preset] of Object.entries(SCENARIO_PRESETS)) {
      if (
        state.fareTier === preset.fareTier &&
        state.applyTaxCredit730 === preset.applyTaxCredit730 &&
        state.activeMonths === preset.activeMonths &&
        state.weekdayDays === preset.weekdayDays &&
        state.weekendDays === preset.weekendDays &&
        state.extraTripsPerMonth === preset.extraTripsPerMonth
      ) {
        return key;
      }
    }
    return null;
  }

  function optionNameForCode(code, t) {
    if (code === 0) return t.optNameSingle;
    if (code === 1) return t.optNameCarnet;
    if (code === 2) return t.optNameMonthly;
    return t.optNameAnnual;
  }

  function tierLabelFor(tier, t) {
    if (tier === 'under27') return t.tierUnder27;
    if (tier === 'senior') return t.tierSenior;
    return t.tierOrdinary;
  }

  function nextBestNameForResult(res, t) {
    const entries = [
      { code: 0, cost: res.singleTotalCents },
      { code: 1, cost: res.carnetTotalCents },
      { code: 2, cost: res.monthlyNetCents },
      { code: 3, cost: res.annualNetCents }
    ].filter(e => e.code !== res.cheapestOptionCode);
    entries.sort((a, b) => a.cost - b.cost || a.code - b.code);
    return optionNameForCode(entries[0].code, t);
  }

  const workbench = CalculatorKit.mountCalculatorWorkbench({
    appId: 'it-atm-milano',
    release: typeof RELEASE === 'string' ? RELEASE : '',
    messages,
    matchLanguage,
    detectLanguage,
    stateSchema,
    normalizeState: normalizeStateRuntime,
    parseHashState: () => parseScenarioHash(location.hash),
    isLawReviewDue,
    inputs: [
      {
        id: 'activeMonthsInput',
        field: 'activeMonths',
        parse: raw => parseWholeIntStrict(raw, { min: MIN_ACTIVE_MONTHS, max: MAX_ACTIVE_MONTHS }),
        formatDisplay: val => String(Math.round(Number(val) || 1)),
        formatFocus: val => String(Math.round(Number(val) || 1)),
        stepDownId: 'activeMonthsDown',
        stepUpId: 'activeMonthsUp',
        stepDelta: 1,
        stepMin: MIN_ACTIVE_MONTHS,
        stepMax: MAX_ACTIVE_MONTHS
      },
      {
        id: 'weekdayDaysInput',
        field: 'weekdayDays',
        parse: raw => parseWholeIntStrict(raw, { min: 0, max: MAX_WEEKDAY_DAYS }),
        formatDisplay: val => String(Math.round(Number(val) || 0)),
        formatFocus: val => String(Math.round(Number(val) || 0)),
        stepDownId: 'weekdayDaysDown',
        stepUpId: 'weekdayDaysUp',
        stepDelta: 1,
        stepMin: 0,
        stepMax: MAX_WEEKDAY_DAYS
      },
      {
        id: 'weekendDaysInput',
        field: 'weekendDays',
        parse: raw => parseWholeIntStrict(raw, { min: 0, max: MAX_WEEKEND_DAYS }),
        formatDisplay: val => String(Math.round(Number(val) || 0)),
        formatFocus: val => String(Math.round(Number(val) || 0)),
        stepDownId: 'weekendDaysDown',
        stepUpId: 'weekendDaysUp',
        stepDelta: 1,
        stepMin: 0,
        stepMax: MAX_WEEKEND_DAYS
      },
      {
        id: 'extraTripsInput',
        field: 'extraTripsPerMonth',
        parse: raw => parseWholeIntStrict(raw, { min: 0, max: MAX_EXTRA_TRIPS }),
        formatDisplay: val => String(Math.round(Number(val) || 0)),
        formatFocus: val => String(Math.round(Number(val) || 0)),
        stepDownId: 'extraTripsDown',
        stepUpId: 'extraTripsUp',
        stepDelta: 1,
        stepMin: 0,
        stepMax: MAX_EXTRA_TRIPS
      }
    ],
    segmented: [
      {
        selector: '[data-fare-tier]',
        datasetKey: 'fareTier',
        field: 'fareTier'
      },
      {
        selector: '[data-tax-credit]',
        datasetKey: 'taxCredit',
        field: 'applyTaxCredit730'
      }
    ],
    renderView({ state, drafts, hasDraftError, lang, t }) {
      const tierHint = el('tierHint');
      if (tierHint) {
        tierHint.textContent = state.fareTier === 'under27'
          ? t.tierHintUnder27
          : (state.fareTier === 'senior' ? t.tierHintSenior : t.tierHintOrdinary);
      }
      const taxCreditHint = el('taxCreditHint');
      if (taxCreditHint) {
        taxCreditHint.textContent = state.applyTaxCredit730 === 'yes' ? t.taxCreditHintYes : t.taxCreditHintNo;
      }

      const activeDraftKeys = Object.keys(drafts);
      const matchedPreset = activeDraftKeys.length > 0 ? null : detectMatchingPreset(state);
      for (const [key, btnId] of PRESET_BTN_MAP) {
        const btn = el(btnId);
        if (btn) btn.setAttribute('aria-pressed', String(matchedPreset === key));
      }

      const previousInvalid = document.querySelector('input[aria-invalid]');
      if (previousInvalid) {
        previousInvalid.removeAttribute('aria-invalid');
        previousInvalid.removeAttribute('aria-describedby');
      }
      const existingErr = el('fieldError');

      const res = evaluateRuntimeWithDrafts(state, drafts);
      const lawBannerEl = el('lawReview');
      if (lawBannerEl) {
        lawBannerEl.hidden = !(
          isLawReviewDue() ||
          Boolean(res?.dateCtx?.staleRuleFallback) ||
          Boolean(res?.dateCtx?.reviewDue)
        );
      }

      const pill = el('statusPill');
      const banner = el('insightBanner');
      const heroOut = el('bestCostOut');

      if (!res.ok || (hasDraftError && activeDraftKeys.length > 0)) {
        const badInput = res.errorDomId ? el(res.errorDomId) : null;
        const minAttr = badInput?.dataset.min || '0';
        const maxAttr = badInput?.dataset.max || '';
        const errMsg = res.status === 'notApplicable'
          ? t.dateNotApplicableHint
          : t.invalidIntFmt.replaceAll('{min}', minAttr).replaceAll('{max}', maxAttr);

        if (badInput) {
          const errorNode = existingErr || document.createElement('small');
          errorNode.id = 'fieldError';
          errorNode.className = 'field-error';
          errorNode.setAttribute('role', 'alert');
          errorNode.textContent = errMsg;
          badInput.closest('.field').append(errorNode);
          badInput.setAttribute('aria-invalid', 'true');
          badInput.setAttribute('aria-describedby', errorNode.id);
        } else if (existingErr) {
          existingErr.remove();
        }

        // Retract all derived outputs + traceRuleVal + dynamic bar labels cleanly (R266).
        for (const id of DERIVED_OUTPUT_IDS) {
          const node = el(id);
          if (node) node.textContent = '—';
        }
        const bCarnetLbl = el('barCarnetLabel');
        if (bCarnetLbl) bCarnetLbl.textContent = t.barCarnetLabel;
        const bMonthlyLbl = el('barMonthlyLabel');
        if (bMonthlyLbl) bMonthlyLbl.textContent = t.barMonthlyLabel;

        for (const fillId of ['barSingleFill', 'barCarnetFill', 'barMonthlyFill', 'barAnnualFill']) {
          const f = el(fillId);
          if (f) {
            f.style.width = '0%';
            f.classList.remove('is-winner');
          }
        }
        for (const valId of ['barSingleVal', 'barCarnetVal', 'barMonthlyVal', 'barAnnualVal']) {
          el(valId)?.classList.remove('accent-text');
        }
        pill.dataset.status = 'warn';
        pill.textContent = t.statusPaused;
        banner.dataset.tone = 'warn';
        banner.textContent = errMsg;
        return { actionsAllowed: false, snapshot: null };
      }

      if (existingErr) existingErr.remove();

      const traceNode = el('traceRuleVal');
      if (traceNode && res.snapshot) {
        traceNode.textContent = `${res.snapshot.ruleSetId} · ${res.snapshot.evaluationDate}`;
      }

      const winnerName = optionNameForCode(res.cheapestOptionCode, t);
      const nextBestName = nextBestNameForResult(res, t);
      heroOut.textContent = `${winnerName} · ${fmtEurCents(res.bestCostCents, lang)}${t.perYearSuffix}`;
      el('savingsInlineOut').textContent = t.subMetricSavingsFmt
        .replaceAll('{savings}', fmtEurCents(res.savingsVsNextBestCents, lang))
        .replaceAll('{monthly}', fmtEurCents(res.effectiveMonthlyCostCents, lang))
        .replaceAll('{trips}', String(res.totalAnnualTrips));

      pill.dataset.status = 'ok';
      pill.textContent = res.savingsVsNextBestCents > 0
        ? t.statusWinnerSavingsFmt
            .replaceAll('{winner}', winnerName)
            .replaceAll('{savings}', fmtEurCents(res.savingsVsNextBestCents, lang))
        : t.statusWinnerTieFmt.replaceAll('{winner}', winnerName);

      // Dynamic pass-count bar labels
      el('barCarnetLabel').textContent = t.barCarnetLabelFmt.replaceAll('{count}', String(res.carnetCount));
      el('barMonthlyLabel').textContent = t.barMonthlyLabelFmt.replaceAll('{count}', String(res.monthlyCount));

      // 4-way visual annual cost bars
      const maxCost = Math.max(
        res.singleTotalCents,
        res.carnetTotalCents,
        res.monthlyNetCents,
        res.annualNetCents,
        1
      );
      const calcBarWidth = v => (v > 0 ? Math.min(100, Math.max(4, (v / maxCost) * 100)) : 0);

      const barSpecs = [
        [0, 'barSingleFill', 'barSingleVal', res.singleTotalCents],
        [1, 'barCarnetFill', 'barCarnetVal', res.carnetTotalCents],
        [2, 'barMonthlyFill', 'barMonthlyVal', res.monthlyNetCents],
        [3, 'barAnnualFill', 'barAnnualVal', res.annualNetCents]
      ];
      for (const [code, fillId, valId, amount] of barSpecs) {
        const isWin = res.cheapestOptionCode === code;
        const fNode = el(fillId);
        const vNode = el(valId);
        fNode.style.width = `${calcBarWidth(amount).toFixed(1)}%`;
        fNode.classList.toggle('is-winner', isWin);
        vNode.textContent = fmtEurCents(amount, lang);
        vNode.classList.toggle('accent-text', isWin);
      }

      // 4 KPI cells
      el('tripsOut').textContent = t.kpiTripsFmt.replaceAll('{annual}', String(res.totalAnnualTrips));
      el('tripsSub').textContent = t.kpiTripsSubFmt
        .replaceAll('{monthly}', String(res.totalTripsPerActiveMonth))
        .replaceAll('{days}', String(res.weeklyCommuteDays));

      el('monthlyOut').textContent = fmtEurCents(res.effectiveMonthlyCostCents, lang);

      el('taxCreditOut').textContent = fmtEurCents(res.winnerTaxCreditCents, lang);
      el('taxCreditSub').textContent = state.applyTaxCredit730 === 'no'
        ? t.kpiTaxCreditSubOffFmt
        : (res.cheapestOptionCode >= 2 ? t.kpiTaxCreditSubPassFmt : t.kpiTaxCreditSubNoneFmt);

      el('breakEvenOut').textContent = t.kpiBreakEvenFmt.replaceAll('{trips}', String(res.breakEvenSingleVsMonthlyTrips));
      el('breakEvenSub').textContent = t.kpiBreakEvenSubFmt.replaceAll('{annualTrips}', String(res.breakEvenSingleVsAnnualTrips));

      // Contextual insight banner (tie-aware per R266)
      banner.dataset.tone = res.cheapestOptionCode <= 1 ? 'info' : 'ok';
      if (res.savingsVsNextBestCents === 0) {
        banner.textContent = t.insightTieFmt
          .replaceAll('{winner}', winnerName)
          .replaceAll('{next}', nextBestName)
          .replaceAll('{cost}', fmtEurCents(res.bestCostCents, lang))
          .replaceAll('{trips}', String(res.totalAnnualTrips));
      } else if (res.cheapestOptionCode === 0) {
        banner.textContent = t.insightSingleWinsFmt
          .replaceAll('{trips}', String(res.totalAnnualTrips))
          .replaceAll('{single}', fmtEurCents(res.singleTotalCents, lang))
          .replaceAll('{savings}', fmtEurCents(res.savingsVsNextBestCents, lang))
          .replaceAll('{next}', nextBestName)
          .replaceAll('{nextCost}', fmtEurCents(res.secondBestCostCents, lang));
      } else if (res.cheapestOptionCode === 1) {
        banner.textContent = t.insightCarnetWinsFmt
          .replaceAll('{count}', String(res.carnetCount))
          .replaceAll('{carnet}', fmtEurCents(res.carnetTotalCents, lang))
          .replaceAll('{savings}', fmtEurCents(res.savingsVsNextBestCents, lang))
          .replaceAll('{next}', nextBestName)
          .replaceAll('{nextCost}', fmtEurCents(res.secondBestCostCents, lang));
      } else if (res.cheapestOptionCode === 2) {
        banner.textContent = t.insightMonthlyWinsFmt
          .replaceAll('{count}', String(res.monthlyCount))
          .replaceAll('{monthly}', fmtEurCents(res.monthlyNetCents, lang))
          .replaceAll('{credit}', fmtEurCents(res.monthlyTaxCreditCents, lang))
          .replaceAll('{savings}', fmtEurCents(res.savingsVsNextBestCents, lang))
          .replaceAll('{next}', nextBestName)
          .replaceAll('{nextCost}', fmtEurCents(res.secondBestCostCents, lang));
      } else {
        banner.textContent = t.insightAnnualWinsFmt
          .replaceAll('{annual}', fmtEurCents(res.annualNetCents, lang))
          .replaceAll('{credit}', fmtEurCents(res.annualTaxCreditCents, lang))
          .replaceAll('{savings}', fmtEurCents(res.savingsVsNextBestCents, lang))
          .replaceAll('{next}', nextBestName)
          .replaceAll('{nextCost}', fmtEurCents(res.secondBestCostCents, lang))
          .replaceAll('{vsSingle}', fmtEurCents(res.savingsVsSingleCents, lang))
          .replaceAll('{single}', fmtEurCents(res.singleTotalCents, lang));
      }

      return res;
    },
    buildSharePayload({ evalResult: res, state, lang, t, includePrivateScenario, isShareAction }) {
      const isHttp = typeof location !== 'undefined' && /^https?:$/.test(location.protocol);
      const baseUrl = isHttp ? location.origin + location.pathname : '';

      // Default-deny Share privacy (privacy.share: "none")
      if (isShareAction && !includePrivateScenario) {
        const pubText = t.sharePublicText;
        const copyText = baseUrl ? `${pubText}\n${baseUrl}` : pubText;
        return {
          title: document.title,
          text: pubText,
          url: baseUrl,
          copyText,
          copiedMessage: t.shareCopied
        };
      }

      const tierLabel = tierLabelFor(state.fareTier, t);
      const tcLabel = state.applyTaxCredit730 === 'yes' ? t.taxCreditYes : t.taxCreditNo;
      const winnerName = optionNameForCode(res.cheapestOptionCode, t);
      const summary = t.summaryTemplate
        .replaceAll('{tier}', tierLabel)
        .replaceAll('{tc}', tcLabel)
        .replaceAll('{months}', String(state.activeMonths))
        .replaceAll('{days}', String(res.weeklyCommuteDays))
        .replaceAll('{extra}', String(state.extraTripsPerMonth))
        .replaceAll('{trips}', String(res.totalAnnualTrips))
        .replaceAll('{winner}', winnerName)
        .replaceAll('{best}', fmtEurCents(res.bestCostCents, lang))
        .replaceAll('{monthly}', fmtEurCents(res.effectiveMonthlyCostCents, lang))
        .replaceAll('{savings}', fmtEurCents(res.savingsVsNextBestCents, lang))
        .replaceAll('{credit}', fmtEurCents(res.winnerTaxCreditCents, lang))
        .replaceAll('{single}', fmtEurCents(res.singleTotalCents, lang))
        .replaceAll('{carnet}', fmtEurCents(res.carnetTotalCents, lang))
        .replaceAll('{mNet}', fmtEurCents(res.monthlyNetCents, lang))
        .replaceAll('{aNet}', fmtEurCents(res.annualNetCents, lang));

      const shareUrl = isHttp && includePrivateScenario ? baseUrl + encodeScenarioHash(state) : '';
      const bodyWithDisclaimer = `${summary}\n${t.disclaimerShort}`;
      const copyText = shareUrl ? `${bodyWithDisclaimer}\n${shareUrl}` : bodyWithDisclaimer;

      return {
        title: document.title,
        text: bodyWithDisclaimer,
        url: shareUrl,
        copyText,
        copiedMessage: shareUrl ? t.copiedSuccess : t.copied
      };
    },
    buildCsvRows({ evalResult: res, state, t }) {
      const baseWinner = optionNameForCode(res.cheapestOptionCode, t);
      const nextBestName = nextBestNameForResult(res, t);
      const winnerName = res.savingsVsNextBestCents === 0
        ? baseWinner + t.csvTieSuffix.replaceAll('{next}', nextBestName)
        : baseWinner;
      const tierLabel = tierLabelFor(state.fareTier, t);
      const tcLabel = state.applyTaxCredit730 === 'yes' ? t.taxCreditYes : t.taxCreditNo;
      return [
        [{ kind: 'text', value: t.csvColItem }, { kind: 'text', value: t.csvColValue }, { kind: 'text', value: t.csvColUnit }],
        [{ kind: 'text', value: t.fareTierLabel }, { kind: 'text', value: tierLabel }, { kind: 'text', value: t.csvUnitTier }],
        [{ kind: 'text', value: t.taxCreditLabel }, { kind: 'text', value: tcLabel }, { kind: 'text', value: t.csvUnitFlag }],
        [{ kind: 'text', value: t.activeMonthsLabel }, { kind: 'validated-number', minor: BigInt(state.activeMonths), digits: 0 }, { kind: 'text', value: t.csvUnitMonthsYr }],
        [{ kind: 'text', value: t.weekdayDaysLabel }, { kind: 'validated-number', minor: BigInt(state.weekdayDays), digits: 0 }, { kind: 'text', value: t.csvUnitDaysWk }],
        [{ kind: 'text', value: t.weekendDaysLabel }, { kind: 'validated-number', minor: BigInt(state.weekendDays), digits: 0 }, { kind: 'text', value: t.csvUnitDaysWk }],
        [{ kind: 'text', value: t.extraTripsLabel }, { kind: 'validated-number', minor: BigInt(state.extraTripsPerMonth), digits: 0 }, { kind: 'text', value: t.csvUnitTripsMo }],
        [{ kind: 'text', value: t.kpiTripsLabel }, { kind: 'validated-number', minor: BigInt(res.totalAnnualTrips), digits: 0 }, { kind: 'text', value: t.csvUnitTripsYr }],
        [{ kind: 'text', value: t.optNameSingle }, { kind: 'validated-number', minor: BigInt(res.singleTotalCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurYr }],
        [{ kind: 'text', value: `${res.carnetCount} × ${t.optNameCarnet}` }, { kind: 'validated-number', minor: BigInt(res.carnetTotalCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurYr }],
        [{ kind: 'text', value: `${res.monthlyCount} × ${t.optNameMonthly}` }, { kind: 'validated-number', minor: BigInt(res.monthlyNetCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurYr }],
        [{ kind: 'text', value: t.optNameAnnual }, { kind: 'validated-number', minor: BigInt(res.annualNetCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurYr }],
        [{ kind: 'text', value: t.heroLabel }, { kind: 'text', value: winnerName }, { kind: 'text', value: t.csvUnitOption }],
        [{ kind: 'text', value: t.csvRowLowest }, { kind: 'validated-number', minor: BigInt(res.bestCostCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurYr }],
        [{ kind: 'text', value: t.csvRowTaxCredit }, { kind: 'validated-number', minor: BigInt(res.winnerTaxCreditCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurYr }],
        [{ kind: 'text', value: t.csvRowSavingsNext }, { kind: 'validated-number', minor: BigInt(res.savingsVsNextBestCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurYr }],
        [{ kind: 'text', value: t.kpiMonthlyLabel }, { kind: 'validated-number', minor: BigInt(res.effectiveMonthlyCostCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurMo }]
      ];
    }
  });

  // Wire 4 scenario presets via applyMutation so invalid drafts are cleared cleanly
  for (const [key, btnId] of PRESET_BTN_MAP) {
    const btn = el(btnId);
    if (!btn) continue;
    const preset = SCENARIO_PRESETS[key];
    btn.onclick = () => {
      workbench.applyMutation({
        patch: { ...preset },
        clearFieldDrafts: ['activeMonths', 'weekdayDays', 'weekendDays', 'extraTripsPerMonth'],
        mergeKey: `preset-${key}`
      });
    };
  }

  globalThis.webAppCanReload = () => Object.keys(workbench.getDrafts()).length === 0;
}

if (typeof module !== 'undefined') {
  module.exports = atmCalcMod;
}
})();
