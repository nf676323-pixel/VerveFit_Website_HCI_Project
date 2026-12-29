/* ==========================================================================
   VerveFit — Virtual Size Guide & Body Fit Calculation Engine
   Computes personalized size recommendations, confidence %, ease breakdown,
   and drives the interactive live SVG silhouette visualizer.
   ========================================================================== */

window.VerveFitSizing = (function () {
  const SIZES_ORDER = ["XS", "S", "M", "L", "XL", "XXL"];

  function cmToIn(cm) {
    return +(cm / 2.54).toFixed(1);
  }
  function inToCm(inch) {
    return +(inch * 2.54).toFixed(1);
  }
  function kgToLb(kg) {
    return +(kg * 2.20462).toFixed(1);
  }
  function lbToKg(lb) {
    return +(lb / 2.20462).toFixed(1);
  }

  function formatMeasure(cmVal, unit) {
    if (unit === "in") return `${cmToIn(cmVal)} in`;
    return `${Math.round(cmVal * 10) / 10} cm`;
  }
  function formatWeight(kgVal, unit) {
    if (unit === "in") return `${Math.round(kgToLb(kgVal))} lb`;
    return `${Math.round(kgVal)} kg`;
  }

  /* Distance of value from a [min, max] range; 0 if inside range */
  function rangeDelta(val, range) {
    const [lo, hi] = range;
    if (val >= lo && val <= hi) return 0;
    return val < lo ? val - lo : val - hi; // negative = smaller than range, positive = larger
  }

  /* Compute comfort ease status for a single zone */
  function easeStatus(val, range, garmentEaseBonus) {
    const mid = (range[0] + range[1]) / 2;
    const diff = val - mid - (garmentEaseBonus || 0) * 0.15;
    const halfSpan = (range[1] - range[0]) / 2 + 1.5;
    const norm = Math.max(-1, Math.min(1, diff / (halfSpan * 2.2))); // -1 = loose, 0 = ideal, +1 = tight
    let label = "Ideal Fit";
    let tone = "ideal";
    if (norm > 0.55) { label = "Snug / Tight"; tone = "tight"; }
    else if (norm > 0.25) { label = "Fitted"; tone = "fitted"; }
    else if (norm < -0.55) { label = "Relaxed / Loose"; tone = "loose"; }
    else if (norm < -0.25) { label = "Easy Room"; tone = "easy"; }
    return { norm, label, tone, diff: +(val - mid).toFixed(1) };
  }

  /* Main recommendation calculator */
  function recommend(profile, chartType = "tops", product = null) {
    const charts = window.VERVE_DATA.sizeCharts;
    const chart = charts[chartType] || charts.tops;
    const prefShift = profile.fitPref === "snug" ? -0.45 : profile.fitPref === "relaxed" ? 0.55 : 0;

    // Slight fit weighting based on product cut
    const productFitShift = product && product.fit === "Slim" ? 0.25 : product && product.fit === "Relaxed" ? -0.18 : 0;
    const totalShift = prefShift + productFitShift;

    // Weights differ by garment type so recommendation feels domain-accurate
    const weights = chartType === "bottoms"
      ? { chest: 0.05, waist: 0.42, hip: 0.36, shoulder: 0.02, height: 0.08, weight: 0.07 }
      : chartType === "dresses"
      ? { chest: 0.30, waist: 0.32, hip: 0.26, shoulder: 0.04, height: 0.04, weight: 0.04 }
      : chartType === "outerwear"
      ? { chest: 0.36, waist: 0.16, hip: 0.12, shoulder: 0.22, height: 0.07, weight: 0.07 }
      : { chest: 0.38, waist: 0.20, hip: 0.10, shoulder: 0.18, height: 0.07, weight: 0.07 };

    const scored = chart.sizes.map((row, idx) => {
      const mChest = rangeDelta(profile.chest, row.chest);
      const mWaist = rangeDelta(profile.waist, row.waist);
      const mHip = rangeDelta(profile.hip, row.hip);
      const mShoulder = rangeDelta(profile.shoulder || 44, row.shoulder);
      const mHeight = rangeDelta(profile.height, row.height) * 0.45;
      const mWeight = rangeDelta(profile.weight, row.weight) * 0.55;

      const penalty =
        Math.abs(mChest) * weights.chest * 2.1 +
        Math.abs(mWaist) * weights.waist * 2.1 +
        Math.abs(mHip) * weights.hip * 1.9 +
        Math.abs(mShoulder) * weights.shoulder * 2.6 +
        Math.abs(mHeight) * weights.height * 1.2 +
        Math.abs(mWeight) * weights.weight * 1.3;

      // Apply user fit preference smoothly across index order
      const prefBias = Math.abs(idx - (idx + 0)) * 0;
      return { row, idx, rawPenalty: penalty + prefBias };
    });

    // Find base best index
    scored.sort((a, b) => a.rawPenalty - b.rawPenalty);
    let best = scored[0];

    // Shift up/down for snug or relaxed preference if close
    if (totalShift >= 0.45 && best.idx < chart.sizes.length - 1) {
      const next = chart.sizes[best.idx + 1];
      best = { row: next, idx: best.idx + 1, rawPenalty: Math.max(0.6, best.rawPenalty * 1.08) };
    } else if (totalShift <= -0.4 && best.idx > 0) {
      const prev = chart.sizes[best.idx - 1];
      best = { row: prev, idx: best.idx - 1, rawPenalty: Math.max(0.6, best.rawPenalty * 1.08) };
    }

    // Also compute match for available product sizes if a product restricts sizes
    let sizeName = best.row.size;
    if (product && product.sizes && !product.sizes.includes(sizeName)) {
      const avail = chart.sizes.filter(s => product.sizes.includes(s.size));
      if (avail.length) {
        best = { row: avail[avail.length - 1], idx: chart.sizes.indexOf(avail[avail.length - 1]), rawPenalty: best.rawPenalty + 2 };
        sizeName = best.row.size;
      }
    }

    const confidence = Math.max(71, Math.min(98, Math.round(97 - best.rawPenalty * 2.9)));
    const bonus = product && product.garmentEase ? product.garmentEase : { chest: 5, waist: 4, hip: 5 };

    const zones = {
      chest: easeStatus(profile.chest, best.row.chest, bonus.chest),
      waist: easeStatus(profile.waist, best.row.waist, bonus.waist),
      hip: easeStatus(profile.hip, best.row.hip, bonus.hip),
      shoulder: easeStatus(profile.shoulder || 44, best.row.shoulder, 1.5)
    };

    const altSize = best.idx < chart.sizes.length - 1 && profile.fitPref !== "snug"
      ? chart.sizes[best.idx + 1].size
      : best.idx > 0 ? chart.sizes[best.idx - 1].size : null;

    let reason = `Matches your chest (${profile.chest} cm), waist (${profile.waist} cm), and ${profile.fitPref || "regular"} preference.`;
    if (chartType === "bottoms") {
      reason = `Prioritizes your waist (${profile.waist} cm) and hip (${profile.hip} cm) for zero gapping.`;
    } else if (chartType === "outerwear") {
      reason = `Gives layering room across your shoulders (${profile.shoulder || 44} cm) and chest (${profile.chest} cm).`;
    } else if (chartType === "dresses") {
      reason = `Balanced across bust (${profile.chest} cm), waist (${profile.waist} cm), and hip (${profile.hip} cm).`;
    }

    return {
      size: sizeName,
      sizeRow: best.row,
      confidence,
      altSize,
      zones,
      reason,
      chart
    };
  }

  /* Evaluate fit zones for a specifically chosen size (used on PDP size selector) */
  function evaluateSize(profile, chartType, selectedSize, product = null) {
    const chart = (window.VERVE_DATA.sizeCharts[chartType] || window.VERVE_DATA.sizeCharts.tops);
    const row = chart.sizes.find(s => s.size === selectedSize) || chart.sizes[2];
    const bonus = product && product.garmentEase ? product.garmentEase : { chest: 5, waist: 4, hip: 5 };
    return {
      size: row.size,
      row,
      zones: {
        chest: easeStatus(profile.chest, row.chest, bonus.chest),
        waist: easeStatus(profile.waist, row.waist, bonus.waist),
        hip: easeStatus(profile.hip, row.hip, bonus.hip),
        shoulder: easeStatus(profile.shoulder || 44, row.shoulder, 1.5)
      }
    };
  }

  /* Render responsive SVG Virtual Body Silhouette reflecting real measurements */
  function renderSilhouetteSVG(profile, options = {}) {
    const chest = Math.max(76, Math.min(130, Number(profile.chest) || 96));
    const waist = Math.max(58, Math.min(118, Number(profile.waist) || 80));
    const hip = Math.max(82, Math.min(136, Number(profile.hip) || 102));
    const shoulder = Math.max(36, Math.min(56, Number(profile.shoulder) || 44));
    const shape = profile.bodyShape || "straight";
    const unit = options.unit || profile.unit || "cm";
    const activeZone = options.activeZone || "";

    // Shape multiplier hints for natural silhouette silhouette
    const sBonus = shape === "broad" ? 4 : shape === "pear" ? -3 : 0;
    const hBonus = shape === "pear" ? 5 : shape === "hourglass" ? 3 : 0;
    const wBonus = shape === "hourglass" ? -4 : shape === "athletic" ? -2 : 0;

    // Normalize widths around SVG center X = 130
    const shHalf = Math.min(68, Math.max(34, ((shoulder + sBonus) / 44) * 46));
    const chHalf = Math.min(64, Math.max(30, (chest / 96) * 40));
    const waHalf = Math.min(58, Math.max(24, ((waist + wBonus) / 80) * 32));
    const hiHalf = Math.min(68, Math.max(32, ((hip + hBonus) / 102) * 42));
    const thighHalf = Math.max(15, hiHalf * 0.42);
    const cx = 130;

    const lineCol = (zone) => activeZone === zone ? "#B85630" : "#143628";
    const lineW = (zone) => activeZone === zone ? "2.6" : "1.6";
    const bgChip = (zone) => activeZone === zone ? "#B85630" : "#143628";

    const fVal = (v) => unit === "in" ? `${cmToIn(v)}"` : `${Math.round(v)} cm`;

    const bodyPath = `
      M ${cx - 11} 58
      C ${cx - 11} 68, ${cx - shHalf + 8} 72, ${cx - shHalf} 86
      C ${cx - shHalf - 6} 98, ${cx - shHalf - 10} 150, ${cx - shHalf - 6} 200
      C ${cx - shHalf - 4} 208, ${cx - shHalf + 7} 208, ${cx - shHalf + 9} 198
      L ${cx - chHalf - 3} 124
      C ${cx - chHalf} 138, ${cx - waHalf} 156, ${cx - waHalf} 170
      C ${cx - waHalf} 188, ${cx - hiHalf} 198, ${cx - hiHalf} 218
      C ${cx - hiHalf} 248, ${cx - hiHalf + 8} 290, ${cx - thighHalf - 8} 348
      L ${cx - 10} 348
      L ${cx - 4} 246
      Q ${cx} 236, ${cx + 4} 246
      L ${cx + 10} 348
      L ${cx + thighHalf + 8} 348
      C ${cx + hiHalf - 8} 290, ${cx + hiHalf} 248, ${cx + hiHalf} 218
      C ${cx + hiHalf} 198, ${cx + waHalf} 188, ${cx + waHalf} 170
      C ${cx + waHalf} 156, ${cx + chHalf} 138, ${cx + chHalf + 3} 124
      L ${cx + shHalf - 9} 198
      C ${cx + shHalf - 7} 208, ${cx + shHalf + 4} 208, ${cx + shHalf + 6} 200
      C ${cx + shHalf + 10} 150, ${cx + shHalf + 6} 98, ${cx + shHalf} 86
      C ${cx + shHalf - 8} 72, ${cx + 11} 68, ${cx + 11} 58
      Z
    `;

    return `
    <svg viewBox="0 0 260 368" class="fit-silhouette-svg" role="img" aria-label="Interactive virtual body silhouette showing chest ${fVal(chest)}, waist ${fVal(waist)}, hip ${fVal(hip)}, and shoulder ${fVal(shoulder)} measurements">
      <defs>
        <linearGradient id="silGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#DCE8E1"/>
          <stop offset="55%" stop-color="#C9DBD0"/>
          <stop offset="100%" stop-color="#B9CEC2"/>
        </linearGradient>
      </defs>

      <!-- Subtle grid lines for studio scan feel -->
      <line x1="18" y1="86" x2="242" y2="86" stroke="#E7E3DC" stroke-width="1" stroke-dasharray="3 4"/>
      <line x1="18" y1="126" x2="242" y2="126" stroke="#E7E3DC" stroke-width="1" stroke-dasharray="3 4"/>
      <line x1="18" y1="172" x2="242" y2="172" stroke="#E7E3DC" stroke-width="1" stroke-dasharray="3 4"/>
      <line x1="18" y1="218" x2="242" y2="218" stroke="#E7E3DC" stroke-width="1" stroke-dasharray="3 4"/>
      <line x1="${cx}" y1="16" x2="${cx}" y2="356" stroke="#ECE9E2" stroke-width="1"/>

      <!-- Head -->
      <ellipse cx="${cx}" cy="34" rx="17" ry="21" fill="url(#silGrad)" stroke="#143628" stroke-opacity="0.35" stroke-width="1.2"/>
      <!-- Body -->
      <path d="${bodyPath}" fill="url(#silGrad)" stroke="#143628" stroke-opacity="0.45" stroke-width="1.3" stroke-linejoin="round"/>

      <!-- Measurement: Shoulder -->
      <g class="measure-guide" data-zone="shoulder">
        <line x1="${cx - shHalf}" y1="86" x2="${cx + shHalf}" y2="86" stroke="${lineCol('shoulder')}" stroke-width="${lineW('shoulder')}" stroke-dasharray="4 3"/>
        <circle cx="${cx - shHalf}" cy="86" r="3.4" fill="${lineCol('shoulder')}"/>
        <circle cx="${cx + shHalf}" cy="86" r="3.4" fill="${lineCol('shoulder')}"/>
        <rect x="190" y="75" width="60" height="20" rx="10" fill="${bgChip('shoulder')}"/>
        <text x="220" y="88.5" text-anchor="middle" fill="#fff" font-size="9.2" font-weight="600" font-family="Inter, sans-serif">SH ${fVal(shoulder)}</text>
      </g>

      <!-- Measurement: Chest -->
      <g class="measure-guide" data-zone="chest">
        <line x1="${cx - chHalf}" y1="126" x2="${cx + chHalf}" y2="126" stroke="${lineCol('chest')}" stroke-width="${lineW('chest')}"/>
        <circle cx="${cx - chHalf}" cy="126" r="3.6" fill="${lineCol('chest')}"/>
        <circle cx="${cx + chHalf}" cy="126" r="3.6" fill="${lineCol('chest')}"/>
        <rect x="6" y="115" width="66" height="20" rx="10" fill="${bgChip('chest')}"/>
        <text x="39" y="128.5" text-anchor="middle" fill="#fff" font-size="9.2" font-weight="600" font-family="Inter, sans-serif">CH ${fVal(chest)}</text>
      </g>

      <!-- Measurement: Waist -->
      <g class="measure-guide" data-zone="waist">
        <line x1="${cx - waHalf}" y1="172" x2="${cx + waHalf}" y2="172" stroke="${lineCol('waist')}" stroke-width="${lineW('waist')}"/>
        <circle cx="${cx - waHalf}" cy="172" r="3.6" fill="${lineCol('waist')}"/>
        <circle cx="${cx + waHalf}" cy="172" r="3.6" fill="${lineCol('waist')}"/>
        <rect x="190" y="161" width="62" height="20" rx="10" fill="${bgChip('waist')}"/>
        <text x="221" y="174.5" text-anchor="middle" fill="#fff" font-size="9.2" font-weight="600" font-family="Inter, sans-serif">WA ${fVal(waist)}</text>
      </g>

      <!-- Measurement: Hip -->
      <g class="measure-guide" data-zone="hip">
        <line x1="${cx - hiHalf}" y1="218" x2="${cx + hiHalf}" y2="218" stroke="${lineCol('hip')}" stroke-width="${lineW('hip')}"/>
        <circle cx="${cx - hiHalf}" cy="218" r="3.6" fill="${lineCol('hip')}"/>
        <circle cx="${cx + hiHalf}" cy="218" r="3.6" fill="${lineCol('hip')}"/>
        <rect x="6" y="207" width="64" height="20" rx="10" fill="${bgChip('hip')}"/>
        <text x="38" y="220.5" text-anchor="middle" fill="#fff" font-size="9.2" font-weight="600" font-family="Inter, sans-serif">HP ${fVal(hip)}</text>
      </g>

      <!-- Height vertical indicator -->
      <line x1="250" y1="15" x2="250" y2="348" stroke="#6B7280" stroke-width="1" stroke-dasharray="2 2"/>
      <text x="247" y="362" text-anchor="end" fill="#4A525A" font-size="9.5" font-weight="600" font-family="Inter, sans-serif">Height: ${fVal(profile.height || 174)}</text>
    </svg>`;
  }

  return {
    SIZES_ORDER,
    cmToIn,
    inToCm,
    kgToLb,
    lbToKg,
    formatMeasure,
    formatWeight,
    recommend,
    evaluateSize,
    renderSilhouetteSVG
  };
})();
