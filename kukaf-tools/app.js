/* ==========================================================================
   Kukaf Tools — Dairy Farm Management Toolkit (ES6+)
   Zero external dependencies, offline-ready, localStorage persistence.
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "kukaf_dairy_toolkit_v1";

  const GCONV_DATA = {
    area: {
      name: "area",
      defaultLeft: "m2",
      defaultRight: "ha",
      units: {
        m2:   { label: "Square metre (m²)",      toBase: 1 },
        km2:  { label: "Square kilometre (km²)", toBase: 1e6 },
        cm2:  { label: "Square centimetre (cm²)", toBase: 1e-4 },
        ha:   { label: "Hectare (ha)",           toBase: 10000 },
        ac:   { label: "Acre (ac)",              toBase: 4046.8564224 },
        ft2:  { label: "Square foot (ft²)",      toBase: 0.09290304 },
        in2:  { label: "Square inch (in²)",      toBase: 0.00064516 },
        mi2:  { label: "Square mile (mi²)",      toBase: 2589988.110336 }
      }
    },
    data_transfer: {
      name: "data transfer rate",
      defaultLeft: "Mbps",
      defaultRight: "MBps",
      units: {
        bps:  { label: "Bit per second (bps)",       toBase: 1 },
        kbps: { label: "Kilobit per second (kbps)",  toBase: 1e3 },
        Mbps: { label: "Megabit per second (Mbps)",  toBase: 1e6 },
        Gbps: { label: "Gigabit per second (Gbps)",  toBase: 1e9 },
        kBps: { label: "Kilobyte per second (kB/s)", toBase: 8e3 },
        MBps: { label: "Megabyte per second (MB/s)", toBase: 8e6 },
        GBps: { label: "Gigabyte per second (GB/s)", toBase: 8e9 }
      }
    },
    digital_storage: {
      name: "digital storage",
      defaultLeft: "GB",
      defaultRight: "MB",
      units: {
        bit: { label: "Bit",          toBase: 0.125 },
        B:   { label: "Byte (B)",     toBase: 1 },
        KB:  { label: "Kilobyte (KB)", toBase: 1e3 },
        MB:  { label: "Megabyte (MB)", toBase: 1e6 },
        GB:  { label: "Gigabyte (GB)", toBase: 1e9 },
        TB:  { label: "Terabyte (TB)", toBase: 1e12 },
        PB:  { label: "Petabyte (PB)", toBase: 1e15 }
      }
    },
    energy: {
      name: "energy",
      defaultLeft: "MJ",
      defaultRight: "Mcal",
      units: {
        J:    { label: "Joule (J)",             toBase: 1 },
        kJ:   { label: "Kilojoule (kJ)",        toBase: 1e3 },
        MJ:   { label: "Megajoule (MJ)",        toBase: 1e6 },
        cal:  { label: "Gram calorie (cal)",    toBase: 4.184 },
        kcal: { label: "Kilocalorie (kcal)",    toBase: 4184 },
        Mcal: { label: "Megacalorie (Mcal)",    toBase: 4.184e6 },
        Wh:   { label: "Watt hour (Wh)",        toBase: 3600 },
        kWh:  { label: "Kilowatt hour (kWh)",   toBase: 3.6e6 },
        BTU:  { label: "BTU",                   toBase: 1055.05585262 }
      }
    },
    frequency: {
      name: "frequency",
      defaultLeft: "Hz",
      defaultRight: "kHz",
      units: {
        Hz:  { label: "Hertz (Hz)",      toBase: 1 },
        kHz: { label: "Kilohertz (kHz)", toBase: 1e3 },
        MHz: { label: "Megahertz (MHz)", toBase: 1e6 },
        GHz: { label: "Gigahertz (GHz)", toBase: 1e9 }
      }
    },
    fuel_economy: {
      name: "fuel economy",
      defaultLeft: "kmL",
      defaultRight: "L100km",
      units: {
        kmL:    { label: "Kilometre per litre (km/L)" },
        L100km: { label: "Litre per 100 km (L/100 km)" },
        mpgUS:  { label: "Miles per US gallon (mpg)" },
        mpgUK:  { label: "Miles per UK gallon (imp. mpg)" }
      }
    },
    length: {
      name: "length",
      defaultLeft: "m",
      defaultRight: "cm",
      units: {
        m:  { label: "Metre (m)",       toBase: 1 },
        cm: { label: "Centimetre (cm)", toBase: 0.01 },
        mm: { label: "Millimetre (mm)", toBase: 0.001 },
        km: { label: "Kilometre (km)",  toBase: 1000 },
        in: { label: "Inch (in)",       toBase: 0.0254 },
        ft: { label: "Foot (ft)",       toBase: 0.3048 },
        yd: { label: "Yard (yd)",       toBase: 0.9144 },
        mi: { label: "Mile (mi)",       toBase: 1609.344 }
      }
    },
    mass: {
      name: "mass",
      defaultLeft: "kg",
      defaultRight: "lb",
      units: {
        kg: { label: "Kilogram (kg)",    toBase: 1 },
        g:  { label: "Gram (g)",         toBase: 0.001 },
        mg: { label: "Milligram (mg)",   toBase: 1e-6 },
        t:  { label: "Metric tonne (t)", toBase: 1000 },
        lb: { label: "Pound (lb)",       toBase: 0.45359237 },
        oz: { label: "Ounce (oz)",       toBase: 0.028349523125 }
      }
    },
    plane_angle: {
      name: "plane angle",
      defaultLeft: "deg",
      defaultRight: "rad",
      units: {
        deg:  { label: "Degree (°)",        toBase: 1 },
        rad:  { label: "Radian (rad)",      toBase: 180 / Math.PI },
        grad: { label: "Gradian (grad)",    toBase: 0.9 },
        min:  { label: "Minute of arc (′)", toBase: 1 / 60 },
        sec:  { label: "Second of arc (″)", toBase: 1 / 3600 }
      }
    },
    pressure: {
      name: "pressure",
      defaultLeft: "kPa",
      defaultRight: "psi",
      units: {
        Pa:   { label: "Pascal (Pa)",     toBase: 1 },
        kPa:  { label: "Kilopascal (kPa)", toBase: 1000 },
        bar:  { label: "Bar",             toBase: 100000 },
        psi:  { label: "PSI (lbf/in²)",   toBase: 6894.757293168 },
        atm:  { label: "Atmosphere (atm)", toBase: 101325 },
        mmHg: { label: "mmHg (torr)",     toBase: 133.322387415 }
      }
    },
    speed: {
      name: "speed",
      defaultLeft: "kmh",
      defaultRight: "ms",
      units: {
        ms:  { label: "Metre per second (m/s)",     toBase: 1 },
        kmh: { label: "Kilometre per hour (km/h)",  toBase: 1 / 3.6 },
        mph: { label: "Mile per hour (mph)",        toBase: 0.44704 },
        fps: { label: "Foot per second (ft/s)",     toBase: 0.3048 },
        kn:  { label: "Knot (kn)",                  toBase: 0.514444444444 }
      }
    },
    temperature: {
      name: "temperature",
      defaultLeft: "C",
      defaultRight: "F",
      units: {
        C: { label: "Celsius (°C)" },
        F: { label: "Fahrenheit (°F)" },
        K: { label: "Kelvin (K)" }
      }
    },
    time: {
      name: "time",
      defaultLeft: "hr",
      defaultRight: "min",
      units: {
        ms:  { label: "Millisecond (ms)", toBase: 0.001 },
        s:   { label: "Second (s)",       toBase: 1 },
        min: { label: "Minute (min)",     toBase: 60 },
        hr:  { label: "Hour (hr)",        toBase: 3600 },
        day: { label: "Day (d)",          toBase: 86400 },
        wk:  { label: "Week (wk)",        toBase: 604800 },
        yr:  { label: "Year (365 d)",     toBase: 31536000 }
      }
    },
    volume: {
      name: "volume",
      defaultLeft: "L",
      defaultRight: "gal",
      units: {
        L:   { label: "Litre (L)",        toBase: 1 },
        mL:  { label: "Millilitre (mL)",  toBase: 0.001 },
        m3:  { label: "Cubic metre (m³)", toBase: 1000 },
        gal: { label: "US gallon (gal)",  toBase: 3.785411784 },
        qt:  { label: "US quart (qt)",    toBase: 0.946352946 },
        pt:  { label: "US pint (pt)",     toBase: 0.473176473 },
        floz:{ label: "US fluid oz",      toBase: 0.0295735295625 }
      }
    }
  };

  // Exact barn reference factor display overrides for quick-match formula text
  const EXACT_FACTORS = {
    "in_cm": 2.54, "cm_in": 0.394,
    "ft_m": 0.305, "m_ft": 3.28,
    "oz_g": 28.35, "g_oz": 0.035,
    "lb_g": 454,   "g_lb": 0.002,
    "lb_kg": 0.454, "kg_lb": 2.21,
    "gal_l": 3.79, "l_gal": 0.264
  };

  const PSPS_DEFAULTS = {
    top: [42, 40, 44, 41, 43, 39, 42, 45, 41, 43],
    mid: [215, 218, 212, 220, 216, 214, 219, 217, 213, 216],
    bot: [182, 185, 180, 184, 181, 183, 186, 182, 179, 184]
  };

  const $ = (id) => document.getElementById(id);

  const num = (id, fallback = NaN) => {
    const el = $(id);
    if (!el) return fallback;
    const v = parseFloat(el.value);
    return Number.isFinite(v) ? v : fallback;
  };

  const setText = (id, value) => {
    const el = $(id);
    if (el) el.textContent = value;
  };

  const fmt = (v, d = 2) => (Number.isFinite(v) ? v.toFixed(d) : "--");

  const setBadge = (id, level, text) => {
    const el = $(id);
    if (!el) return;
    el.className = "status-badge status-" + level;
    el.textContent = text;
  };

  const setValidation = (id, msg) => {
    const el = $(id);
    if (!el) return;
    if (msg) {
      el.textContent = msg;
      el.hidden = false;
    } else {
      el.textContent = "";
      el.hidden = true;
    }
  };

  const showToast = (msg) => {
    const t = $("tk-toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("is-visible");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove("is-visible"), 2200);
  };

  /* -------------------- localStorage Persistence -------------------- */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function saveState() {
    try {
      const data = { fields: {}, activeTab: currentTab() };
      document.querySelectorAll("[data-persist]").forEach((el) => {
        if (el.id) data.fields[el.id] = el.value;
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (_) {
      // Ignore storage errors (private mode, quota)
    }
  }

  function currentTab() {
    const active = document.querySelector(".toolkit-tab.is-active");
    return active ? active.getAttribute("data-tab") : "conversions";
  }

  function activateTab(tabId) {
    document.querySelectorAll(".toolkit-tab").forEach((btn) => {
      const match = btn.getAttribute("data-tab") === tabId;
      btn.classList.toggle("is-active", match);
      btn.setAttribute("aria-selected", match ? "true" : "false");
    });
    document.querySelectorAll(".module-panel").forEach((panel) => {
      panel.classList.toggle("is-active", panel.id === "panel-" + tabId);
    });
    saveState();
  }

  /* -------------------- Build 10-Sample PSPS Grids -------------------- */
  function buildPspsInputs() {
    ["top", "mid", "bot"].forEach((layer) => {
      const container = $("psps-" + layer + "-inputs");
      if (!container || container.childElementCount > 0) return;
      PSPS_DEFAULTS[layer].forEach((val, idx) => {
        const input = document.createElement("input");
        input.type = "number";
        input.className = "tk-input";
        input.id = `psps-${layer}-${idx + 1}`;
        input.min = "0";
        input.step = "0.1";
        input.value = String(val);
        input.setAttribute("aria-label", `${layer} screen sample ${idx + 1} in grams`);
        input.setAttribute("data-persist", "");
        container.appendChild(input);
      });
    });
  }

  /* -------------------- Module 1: Google-Style Unit Converter -------------------- */
  let gconvLastSide = "left";

  function populateGconvUnits(catKey, preferredLeft, preferredRight) {
    const cat = GCONV_DATA[catKey];
    const leftSel = $("gconv-left-unit");
    const rightSel = $("gconv-right-unit");
    if (!cat || !leftSel || !rightSel) return;

    const opts = Object.entries(cat.units)
      .map(([k, u]) => `<option value="${k}">${u.label}</option>`)
      .join("");
    leftSel.innerHTML = opts;
    rightSel.innerHTML = opts;

    leftSel.value = preferredLeft && cat.units[preferredLeft] ? preferredLeft : cat.defaultLeft;
    rightSel.value = preferredRight && cat.units[preferredRight] ? preferredRight : cat.defaultRight;
  }

  function cleanNum(v) {
    if (!Number.isFinite(v)) return "";
    if (Math.abs(v) >= 100000 || (Math.abs(v) > 0 && Math.abs(v) < 0.0001)) {
      return Number(v.toPrecision(6)).toString();
    }
    return parseFloat(v.toFixed(6)).toString();
  }

  function convertTemp(val, from, to) {
    if (from === to) return val;
    let c = val;
    if (from === "F") c = (val - 32) * (5 / 9);
    else if (from === "K") c = val - 273.15;
    if (to === "C") return c;
    if (to === "F") return c * (9 / 5) + 32;
    return c + 273.15;
  }

  function convertFuelEconomy(val, from, to) {
    if (from === to) return val;
    if (val <= 0) return NaN;
    // Convert any input to km/L first
    let kmL = val;
    if (from === "L100km") kmL = 100 / val;
    else if (from === "mpgUS") kmL = val * 0.425143707;
    else if (from === "mpgUK") kmL = val * 0.35400619;
    // Convert km/L to target
    if (to === "kmL") return kmL;
    if (to === "L100km") return 100 / kmL;
    if (to === "mpgUS") return kmL / 0.425143707;
    return kmL / 0.35400619;
  }

  function getFormulaText(catKey, from, to) {
    const cat = GCONV_DATA[catKey];
    if (from === to) return `same unit (${from} = ${to})`;
    if (catKey === "temperature") {
      if (from === "C" && to === "F") return "(°C × 9/5) + 32 = °F";
      if (from === "F" && to === "C") return "(°F − 32) × 5/9 = °C";
      if (from === "C" && to === "K") return "°C + 273.15 = K";
      if (from === "K" && to === "C") return "K − 273.15 = °C";
      if (from === "F" && to === "K") return "(°F − 32) × 5/9 + 273.15 = K";
      return "(K − 273.15) × 9/5 + 32 = °F";
    }
    if (catKey === "fuel_economy") {
      if (from === "kmL" && to === "L100km") return "divide 100 by the km/L value";
      if (from === "L100km" && to === "kmL") return "divide 100 by the L/100 km value";
      if (from === "mpgUS" && to === "L100km") return "divide 235.215 by the US mpg value";
      if (from === "L100km" && to === "mpgUS") return "divide 235.215 by the L/100 km value";
      if (from === "mpgUK" && to === "L100km") return "divide 282.481 by the UK mpg value";
      if (from === "L100km" && to === "mpgUK") return "divide 282.481 by the L/100 km value";
      const ratio = convertFuelEconomy(1, from, to);
      return `multiply the fuel economy value by ${cleanNum(ratio)}`;
    }
    const pairKey = `${from.toLowerCase()}_${to.toLowerCase()}`;
    const ratio = EXACT_FACTORS[pairKey] !== undefined
      ? EXACT_FACTORS[pairKey]
      : cat.units[from].toBase / cat.units[to].toBase;
    if (ratio >= 1) {
      return `multiply the ${cat.name} value by ${cleanNum(ratio)}`;
    }
    const inv = 1 / ratio;
    if (EXACT_FACTORS[pairKey] !== undefined) {
      return `multiply the ${cat.name} value by ${cleanNum(ratio)}`;
    }
    return `divide the ${cat.name} value by ${cleanNum(inv)}`;
  }

  function calcConversions(sourceSide) {
    if (sourceSide) gconvLastSide = sourceSide;
    const catKey = $("gconv-category")?.value || "length";
    const cat = GCONV_DATA[catKey];
    const leftSel = $("gconv-left-unit");
    const rightSel = $("gconv-right-unit");
    const leftEl = $("gconv-left-val");
    const rightEl = $("gconv-right-val");
    if (!cat || !leftSel || !rightSel || !leftEl || !rightEl) return;

    const fromUnit = gconvLastSide === "right" ? rightSel.value : leftSel.value;
    const toUnit = gconvLastSide === "right" ? leftSel.value : rightSel.value;
    const rawVal = parseFloat(gconvLastSide === "right" ? rightEl.value : leftEl.value);

    setText("gconv-formula-text", getFormulaText(catKey, leftSel.value, rightSel.value));

    if (!Number.isFinite(rawVal)) {
      if (gconvLastSide === "right") leftEl.value = "";
      else rightEl.value = "";
      return;
    }

    let result;
    if (catKey === "temperature") {
      result = convertTemp(rawVal, fromUnit, toUnit);
    } else if (catKey === "fuel_economy") {
      result = convertFuelEconomy(rawVal, fromUnit, toUnit);
    } else {
      const pairKey = `${fromUnit.toLowerCase()}_${toUnit.toLowerCase()}`;
      const factor = EXACT_FACTORS[pairKey] !== undefined
        ? EXACT_FACTORS[pairKey]
        : cat.units[fromUnit].toBase / cat.units[toUnit].toBase;
      result = rawVal * factor;
    }

    if (gconvLastSide === "right") leftEl.value = cleanNum(result);
    else rightEl.value = cleanNum(result);

    setText(
      "summary-converter",
      `Kukaf Unit Converter: ${leftEl.value} ${leftSel.value} = ${rightEl.value} ${rightSel.value} (Formula: ${getFormulaText(catKey, leftSel.value, rightSel.value)})`
    );
  }

  /* -------------------- Module 2: Milk & Feed Efficiency -------------------- */
  function calcMilk() {
    const yieldVal = num("milk-yield");
    const fat = num("milk-fat");
    const prot = num("milk-prot");
    const dmi = num("milk-dmi");
    const conc = num("milk-conc");

    if ([yieldVal, fat, prot, dmi, conc].some((v) => !Number.isFinite(v) || v < 0) || dmi <= 0) {
      setValidation("val-milk", "Enter non-negative values and DMI greater than 0.");
      return;
    }
    setValidation("val-milk", "");

    const ecm = yieldVal * (((383 * fat) + (242 * prot) + 783.2) / 3140);
    const fcm = (0.4 * yieldVal) + (15 * yieldVal * (fat / 100));
    const fe = ecm / dmi;
    const milkConc = conc / 0.45;
    const milkForage = fcm - milkConc;

    setText("out-ecm", fmt(ecm, 2));
    setText("out-fcm", fmt(fcm, 2));
    setText("out-fe", fmt(fe, 2));
    setText("out-milk-conc", fmt(milkConc, 2));
    setText("out-milk-forage", fmt(milkForage, 2));

    if (fe >= 1.5) setBadge("badge-fe", "green", "On Target");
    else if (fe >= 1.3) setBadge("badge-fe", "amber", "Watch");
    else setBadge("badge-fe", "red", "Action Needed");

    if (milkForage >= 12) setBadge("badge-forage-milk", "green", "Strong Forage");
    else if (milkForage >= 6) setBadge("badge-forage-milk", "amber", "Moderate");
    else setBadge("badge-forage-milk", "red", "Low Forage Milk");

    setText(
      "summary-milk",
      `Milk & Feed Efficiency Summary\n` +
      `Yield: ${fmt(yieldVal, 1)} | Fat: ${fmt(fat, 2)}% | Protein: ${fmt(prot, 2)}% | DMI: ${fmt(dmi, 1)} kg/d\n` +
      `ECM: ${fmt(ecm, 2)} kg/d | 4% FCM: ${fmt(fcm, 2)} L/d | FE: ${fmt(fe, 2)} kg ECM/kg DMI\n` +
      `Milk from Concentrate: ${fmt(milkConc, 2)} L/d | Milk from Forage: ${fmt(milkForage, 2)} L/d`
    );
  }

  /* -------------------- Module 3: Nutrition, Forage & Ration -------------------- */
  function calcDmi() {
    const bw = num("dmi-bw");
    const milk = num("dmi-milk");
    const fcm = num("dmi-fcm");
    const ndf = num("dmi-ndf");
    const wol = num("dmi-wol");

    if ([bw, milk, fcm, ndf, wol].some((v) => !Number.isFinite(v) || v < 0) || ndf <= 0) return;

    const bw075 = Math.pow(bw, 0.75);
    const ndfPctBw = 120 / ndf;
    const ndfKg = (ndfPctBw / 100) * bw;
    const simple = 0.025 * bw + 0.1 * milk;
    const nrc = 0.1 * bw075 + 0.38 * fcm;
    const roseler = 0.372 * fcm + 0.0968 * bw075 * (1 - Math.exp(-0.192 * (wol + 3.67)));

    setText("out-dmi-ndf", `${fmt(ndfKg, 1)} kg`);
    setText("out-dmi-ndf-pct", `${fmt(ndfPctBw, 2)}% of BW (120 / ${fmt(ndf, 1)})`);
    setText("out-dmi-simple", `${fmt(simple, 1)} kg`);
    setText("out-dmi-nrc", `${fmt(nrc, 1)} kg`);
    setText("out-dmi-roseler", `${fmt(roseler, 1)} kg`);

    setText(
      "summary-dmi",
      `DMI Estimators (BW ${bw} kg, Milk ${milk} kg, FCM ${fcm} kg, NDF ${ndf}%, WOL ${wol})\n` +
      `Forage NDF Rule: ${fmt(ndfPctBw, 2)}% BW (${fmt(ndfKg, 1)} kg/d)\n` +
      `Simple Estimate: ${fmt(simple, 1)} kg/d\n` +
      `NRC (2001) Simplified: ${fmt(nrc, 1)} kg/d\n` +
      `Roseler (1997): ${fmt(roseler, 1)} kg/d`
    );
  }

  function calcRation() {
    const dmi = num("rat-dmi");
    const mc = num("rat-mc");
    const mf = num("rat-mf");
    const md = num("rat-md");
    const fProp = num("rat-forage-dm-prop");
    const cProp = num("rat-conc-dm-prop");
    const cows = num("rat-cows");

    if (
      [dmi, mc, mf, md, fProp, cProp, cows].some((v) => !Number.isFinite(v) || v <= 0) ||
      mc === mf ||
      fProp > 1 ||
      cProp > 1
    ) {
      setValidation("val-ration", "Ensure positive inputs, DM proportions (0–1], and M_C ≠ M_F.");
      return;
    }

    const forageDm = (dmi * (mc - md)) / (mc - mf);
    const concDm = dmi - forageDm;

    if (forageDm < 0 || concDm < 0) {
      setValidation("val-ration", "Required diet M/D must fall between Forage ME (M_F) and Concentrate ME (M_C).");
    } else {
      setValidation("val-ration", "");
    }

    const forageAf = forageDm / fProp;
    const concAf = concDm / cProp;
    const fPct = (forageDm / dmi) * 100;
    const cPct = (concDm / dmi) * 100;

    setText("out-rat-for-dm", `${fmt(forageDm, 2)} kg`);
    setText("out-rat-for-pct", `${fmt(fPct, 1)}% of DM`);
    setText("out-rat-conc-dm", `${fmt(concDm, 2)} kg`);
    setText("out-rat-conc-pct", `${fmt(cPct, 1)}% of DM`);
    setText("out-rat-for-af", `${fmt(forageAf, 2)} kg`);
    setText("out-rat-for-batch", `${fmt(forageAf * cows, 0)} kg batch (${cows} cows)`);
    setText("out-rat-conc-af", `${fmt(concAf, 2)} kg`);
    setText("out-rat-conc-batch", `${fmt(concAf * cows, 0)} kg batch (${cows} cows)`);

    setText(
      "summary-ration",
      `TMR Ration Balance Recipe (${cows} cows, Target DMI ${dmi} kg/d, M/D ${md} MJ/kg DM)\n` +
      `Forage: ${fmt(forageDm, 2)} kg DM/cow (${fmt(fPct, 1)}%) -> ${fmt(forageAf, 2)} kg as-fed/cow | Batch: ${fmt(forageAf * cows, 0)} kg\n` +
      `Concentrate: ${fmt(concDm, 2)} kg DM/cow (${fmt(cPct, 1)}%) -> ${fmt(concAf, 2)} kg as-fed/cow | Batch: ${fmt(concAf * cows, 0)} kg`
    );
  }

  function calcForage() {
    const type = $("for-type").value;
    const adf = num("for-adf");
    const cp = num("for-cp");
    const domd = num("for-domd");
    const madf = num("for-madf");
    const ncd = num("for-ncd");

    if ([adf, cp, domd, madf, ncd].some((v) => !Number.isFinite(v) || v < 0)) return;

    const ddm = 88.9 - (0.779 * adf);
    const tdn = type === "corn" ? 87.84 - (0.70 * adf) : 88.9 - (0.79 * adf);

    let nel = 0;
    let nelNote = "Mcal/lb";
    if (type === "alfalfa") {
      nel = 1.044 - (0.0123 * adf);
      nelNote = "Mcal/lb (Alfalfa)";
    } else if (type === "grass") {
      nel = 1.50 - (0.0267 * adf);
      nelNote = "Mcal/lb (Grass)";
    } else if (type === "mix") {
      nel = 1.044 - (0.0131 * adf);
      const nelAlt = (0.01114 * tdn) - 0.054;
      nelNote = `Mcal/lb (TDN eq: ${fmt(nelAlt, 3)})`;
    } else {
      nel = (0.01114 * tdn) - 0.054;
      nelNote = "Mcal/lb (from TDN%)";
    }

    let dp = 0;
    let dpAlt = "";
    if (type === "corn") {
      dp = (cp * 0.908) - 3.77;
      dpAlt = `Alt (0.70 × CP): ${fmt(0.70 * cp, 2)}%`;
    } else {
      dp = cp - 4.4;
      dpAlt = `Alt (0.72 × CP): ${fmt(0.72 * cp, 2)}%`;
    }

    const meDomd = domd * 0.016;
    const meMadf = 15.0 - (0.0140 * madf);
    const meNcd = 5.45 + (0.0085 * ncd);

    setText("out-for-ddm", `${fmt(ddm, 1)}%`);
    setText("out-for-tdn", `${fmt(tdn, 1)}%`);
    setText("out-for-tdn-sub", type === "corn" ? "Corn silage eq." : "Legume/grass eq.");
    setText("out-for-nel", fmt(nel, 3));
    setText("out-for-nel-sub", nelNote);
    setText("out-for-dp", `${fmt(dp, 2)}%`);
    setText("out-for-dp-alt", dpAlt);
    setText("out-me-domd", fmt(meDomd, 2));
    setText("out-me-madf", fmt(meMadf, 2));
    setText("out-me-ncd", fmt(meNcd, 2));

    setText(
      "summary-forage",
      `Forage Analysis (${type}, ADF ${adf}%, CP ${cp}%)\n` +
      `DDM: ${fmt(ddm, 1)}% | TDN: ${fmt(tdn, 1)}% | NE_L: ${fmt(nel, 3)} Mcal/lb | DP: ${fmt(dp, 2)}%\n` +
      `Silage ME: DOMD ${fmt(meDomd, 2)} | MADF ${fmt(meMadf, 2)} | NCD ${fmt(meNcd, 2)} MJ/kg DM`
    );
  }

  function calcStats(values) {
    const clean = values.filter((v) => Number.isFinite(v) && v >= 0);
    if (clean.length < 2) return null;
    const mean = clean.reduce((a, b) => a + b, 0) / clean.length;
    if (mean === 0) return { mean: 0, sd: 0, cv: 0 };
    const variance = clean.reduce((sum, x) => sum + Math.pow(x - mean, 2), 0) / (clean.length - 1);
    const sd = Math.sqrt(variance);
    return { mean, sd, cv: (sd / mean) * 100 };
  }

  function calcPsps() {
    const summaryLines = ["PSPS Consistency Summary (10 Bunk Samples)"];
    ["top", "mid", "bot"].forEach((layer) => {
      const vals = [];
      for (let i = 1; i <= 10; i++) vals.push(num(`psps-${layer}-${i}`));
      const st = calcStats(vals);
      if (!st) {
        setText(`psps-${layer}-mean`, "--");
        setText(`psps-${layer}-sd`, "--");
        setText(`psps-${layer}-cv`, "--");
        setBadge(`psps-${layer}-badge`, "neutral", "--");
        return;
      }
      setText(`psps-${layer}-mean`, fmt(st.mean, 1));
      setText(`psps-${layer}-sd`, fmt(st.sd, 2));
      setText(`psps-${layer}-cv`, `${fmt(st.cv, 2)}%`);
      if (layer === "top") {
        if (st.cv <= 5) setBadge(`psps-${layer}-badge`, "green", "Uniform");
        else if (st.cv <= 10) setBadge(`psps-${layer}-badge`, "amber", "Watch");
        else setBadge(`psps-${layer}-badge`, "red", "Variable");
      } else {
        if (st.cv <= 3) setBadge(`psps-${layer}-badge`, "green", "On Target (≤3%)");
        else if (st.cv <= 5) setBadge(`psps-${layer}-badge`, "amber", "Watch");
        else setBadge(`psps-${layer}-badge`, "red", "Action Needed");
      }
      summaryLines.push(`${layer.toUpperCase()}: Mean ${fmt(st.mean, 1)} g | SD ${fmt(st.sd, 2)} g | CV ${fmt(st.cv, 2)}%`);
    });
    setText("summary-psps", summaryLines.join("\n"));
  }

  function calcSilo() {
    const weight = num("silo-weight");
    const vol = num("silo-vol");
    const dmPct = num("silo-dm");
    if (!Number.isFinite(weight) || !Number.isFinite(vol) || vol <= 0 || !Number.isFinite(dmPct) || dmPct <= 0) return;

    const bulk = weight / vol;
    const dmDensity = bulk * (dmPct / 100);
    const waterDensity = bulk - dmDensity;
    const porosity = Math.max(0, (1 - (dmDensity / 1560) - (waterDensity / 1000)) * 100);

    setText("out-silo-density", `${fmt(bulk, 0)} kg/m³`);
    setText("out-silo-dm-density", `${fmt(dmDensity, 0)} kg DM/m³`);
    setText("out-silo-porosity", `${fmt(porosity, 1)}%`);

    if (bulk >= 700) setBadge("badge-silo-density", "green", "On Target (≥700)");
    else if (bulk >= 600) setBadge("badge-silo-density", "amber", "Watch");
    else setBadge("badge-silo-density", "red", "Too Loose");

    if (porosity < 40) setBadge("badge-silo-porosity", "green", "Good (<40%)");
    else if (porosity <= 45) setBadge("badge-silo-porosity", "amber", "Watch");
    else setBadge("badge-silo-porosity", "red", "High Air Risk");
  }

  function calcGrazing() {
    const cows = num("graz-cows");
    const dmi = num("graz-dmi");
    const area = num("graz-area");
    if (!Number.isFinite(cows) || !Number.isFinite(dmi) || !Number.isFinite(area) || area <= 0) return;

    const total = cows * dmi;
    const growth = total / area;
    setText("out-graz-demand", `${fmt(growth, 1)}`);
    setText("out-graz-total", `${fmt(total, 0)}`);
  }

  /* -------------------- Module 4: Water Intake -------------------- */
  function calcWater() {
    const dmi = num("wat-dmi");
    const fcm = num("wat-fcm");
    const na = num("wat-na");
    const tmin = num("wat-tmin");
    const cows = num("wat-cows");
    if ([dmi, fcm, na, tmin, cows].some((v) => !Number.isFinite(v)) || cows <= 0) return;

    const fwi = 16.0 + (1.58 * dmi) + (0.90 * fcm) + (0.05 * na) + (1.20 * tmin);
    setText("out-fwi", `${fmt(fwi, 1)} L`);
    setText("out-fwi-group", `${fmt(fwi * cows, 0)} L`);
    setText("summary-water", `Murphy (1983) FWI: ${fmt(fwi, 1)} L/cow/day | Group (${cows} cows): ${fmt(fwi * cows, 0)} L/day`);
  }

  function calcCalfWater() {
    const stage = $("calf-stage").value;
    const water = num("calf-water");
    const dm = num("calf-dm");
    if (!Number.isFinite(water) || !Number.isFinite(dm) || dm <= 0) return;

    const ratio = water / dm;
    const target = stage === "pre" ? 2 : 4;
    setText("out-calf-ratio", `${fmt(ratio, 2)}:1`);
    setText("out-calf-target-sub", `Target ${target}:1 (${stage}-weaning)`);
    setText("out-calf-water-target", `${fmt(dm * target, 1)} L`);

    if (ratio >= target) setBadge("badge-calf-ratio", "green", "On Target");
    else if (ratio >= target * 0.85) setBadge("badge-calf-ratio", "amber", "Watch");
    else setBadge("badge-calf-ratio", "red", "Low Water");
  }

  /* -------------------- Module 5: Heat Stress & Cooling -------------------- */
  function calcThi() {
    const tC = num("thi-temp");
    const rh = num("thi-rh");
    if (!Number.isFinite(tC) || !Number.isFinite(rh) || rh < 0 || rh > 100) return;

    const tF = 1.8 * tC + 32;
    const thi = tF - ((0.55 - 0.0055 * rh) * (tF - 58));

    setText("out-thi", fmt(thi, 1));
    setText("out-thi-f", `${fmt(tC, 1)} °C = ${fmt(tF, 1)} °F | RH ${rh}%`);

    const alert = $("alert-thi");
    if (thi >= 75) {
      setBadge("badge-thi", "red", "Severe (≥75)");
      alert.className = "alert-strip is-red";
      alert.textContent = "Action Needed (THI ≥ 75): Switch from misters to feed-lane soakers with forced fan cooling immediately.";
    } else if (thi > 70) {
      setBadge("badge-thi", "amber", "Moderate (>70)");
      alert.className = "alert-strip is-amber";
      alert.textContent = "Watch (THI > 70): Pregnancy rate drops and milk yield declines. Activate fans and shade/cooling.";
    } else if (thi >= 68) {
      setBadge("badge-thi", "amber", "Threshold (≥68)");
      alert.className = "alert-strip is-amber";
      alert.textContent = "Watch (THI ≥ 68): Milk yield begins declining in high-producing cows. Verify waterers and airflow.";
    } else {
      setBadge("badge-thi", "green", "Comfort Zone");
      alert.className = "alert-strip is-green";
      alert.textContent = "On Target (THI < 68): Minimal thermal stress expected.";
    }
  }

  function calcSoaker() {
    const lenM = num("soak-len");
    const flow = num("soak-flow");
    if (!Number.isFinite(lenM) || lenM <= 0 || !Number.isFinite(flow) || flow <= 0) return;

    const spacingM = 2.29;
    const rawNozzles = lenM / spacingM;
    const nozzles = Math.ceil(rawNozzles);
    const totalFlow = nozzles * flow;

    setText("out-soak-nozzles", `${nozzles}`);
    setText("out-soak-raw", `Exact: ${fmt(rawNozzles, 1)} (${fmt(lenM, 1)} m ÷ ${spacingM} m)`);
    setText("out-soak-total", `${fmt(totalFlow, 1)} L/min`);
    setText("out-soak-len-m", `Lane: ${fmt(lenM, 1)} m | 2.29–2.44 m spacing`);

    if (flow >= 1.3) setBadge("badge-soak", "green", "Flow OK (≥1.3)");
    else setBadge("badge-soak", "red", "Low Flow (<1.3)");
  }

  /* -------------------- Module 6: Comfort, Lameness & Footbath -------------------- */
  function calcComfort() {
    const lying = num("cci-lying");
    const standing = num("cci-standing");
    const total = lying + standing;
    if (!Number.isFinite(lying) || !Number.isFinite(standing) || total <= 0) {
      setText("out-cci", "--");
      setText("out-ssi", "--");
      setBadge("badge-cci", "neutral", "--");
      setBadge("badge-ssi", "neutral", "--");
      return;
    }

    const cci = (lying / total) * 100;
    const ssi = (standing / total) * 100;

    setText("out-cci", `${fmt(cci, 1)}%`);
    setText("out-ssi", `${fmt(ssi, 1)}%`);

    if (cci > 85) setBadge("badge-cci", "green", "On Target (>85%)");
    else if (cci >= 80) setBadge("badge-cci", "amber", "Watch");
    else setBadge("badge-cci", "red", "Action Needed");

    if (ssi <= 15) setBadge("badge-ssi", "green", "On Target");
    else if (ssi <= 20) setBadge("badge-ssi", "amber", "Watch");
    else setBadge("badge-ssi", "red", "Lameness Risk (>20%)");
  }

  function calcLameness() {
    const newly = num("lam-new");
    const atRisk = num("lam-atrisk");
    const days = num("lam-days");
    if (!Number.isFinite(newly) || !Number.isFinite(atRisk) || atRisk <= 0 || !Number.isFinite(days) || days <= 0) return;

    const inc = (newly / atRisk) * 100;
    const annual = inc * (365 / days);

    setText("out-lam-inc", `${fmt(inc, 2)}%`);
    setText("out-lam-sub", `per ${days} days (${newly} / ${atRisk})`);
    setText("out-lam-annual", `${fmt(annual, 1)}`);
  }

  function calcFootbath() {
    const len = num("fb-len");
    const wid = num("fb-wid");
    const depth = num("fb-depth");
    const conc = num("fb-conc");
    const chemName = ($("fb-chem").value || "Chemical").trim();

    if ([len, wid, depth, conc].some((v) => !Number.isFinite(v) || v < 0) || len <= 0 || wid <= 0 || depth <= 0 || conc > 100) {
      return;
    }

    const volume = len * wid * depth * 1000;
    const chemAmt = volume * (conc / 100);
    const waterAmt = volume - chemAmt;

    setText("fb-recipe-chem", chemName);
    setText("out-fb-conc-lbl", `${fmt(conc, 1)}%`);
    setText("out-fb-vol", `${fmt(volume, 1)} L`);
    setText("out-fb-chem", `${fmt(chemAmt, 2)} kg (or L)`);
    setText("out-fb-water", `${fmt(waterAmt, 1)} L`);

    const issues = [];
    if (len < 3.0) issues.push(`length ${fmt(len, 1)} m (< 3.0 m)`);
    if (wid < 1.1 || wid > 1.8) issues.push(`width ${fmt(wid, 1)} m (1.1–1.8 m target)`);
    if (depth < 0.095 || depth > 0.125) issues.push(`depth ${fmt(depth * 100, 0)} cm (10 cm target)`);

    const alert = $("alert-fb-dims");
    if (issues.length === 0) {
      setBadge("badge-fb-dims", "green", "On Target");
      alert.style.display = "none";
    } else {
      setBadge("badge-fb-dims", "amber", "Check Dimensions");
      alert.style.display = "block";
      alert.className = "alert-strip is-amber";
      alert.textContent = `Dimension note: verify ${issues.join(", ")}.`;
    }

    setText(
      "summary-footbath",
      `FOOTBATH WALL MIXING RECIPE — ${chemName} (${fmt(conc, 1)}%)\n` +
      `Bath Size: ${fmt(len, 2)} m L × ${fmt(wid, 2)} m W × ${fmt(depth * 100, 1)} cm D\n` +
      `Total Solution: ${fmt(volume, 1)} L\n` +
      `Add ${chemName}: ${fmt(chemAmt, 2)} kg (or L)\n` +
      `Add Clean Water: ${fmt(waterAmt, 1)} L`
    );
  }

  /* -------------------- Module 7: Reproduction & Herd -------------------- */
  function calcRepro() {
    const vwp = $("rep-vwp").value;
    const elig = num("rep-elig");
    const ins = num("rep-ins");
    const preg = num("rep-preg");
    const diagDim = num("rep-diag-dim");

    if (Number.isFinite(elig) && elig > 0 && Number.isFinite(ins) && ins >= 0) {
      const ir = (ins / elig) * 100;
      const pr = Number.isFinite(preg) && preg >= 0 ? (preg / elig) * 100 : NaN;
      setText("out-rep-ir", `${fmt(ir, 1)}%`);
      setBadge("badge-rep-ir", ir > 60 ? "green" : ir >= 50 ? "amber" : "red", ir > 60 ? "On Target (>60%)" : ir >= 50 ? "Watch" : "Action Needed");

      if (Number.isFinite(pr)) {
        setText("out-rep-pr", `${fmt(pr, 1)}%`);
        setBadge("badge-rep-pr", pr > 25 ? "green" : pr >= 18 ? "amber" : "red", pr > 25 ? `On Target (${vwp}d VWP)` : pr >= 18 ? "Watch" : "Action Needed");
      }
    }

    if (Number.isFinite(ins) && ins > 0 && Number.isFinite(preg) && preg >= 0) {
      setText("out-rep-pai", `${fmt((preg / ins) * 100, 1)}%`);
      setText("out-rep-diag-sub", `at ${Number.isFinite(diagDim) ? diagDim : "--"} d post-AI`);
    } else {
      setText("out-rep-pai", "--");
    }

    [100, 200, 300].forEach((d) => {
      const e = num(`ic${d}-elig`);
      const p = num(`ic${d}-preg`);
      setText(`out-ic${d}`, e > 0 && p >= 0 ? `${fmt((p / e) * 100, 1)}%` : "--");
    });
  }

  /* -------------------- Module 8: Parlor & Calf Cold -------------------- */
  function calcParlor() {
    const cows = num("par-cows");
    const hrs = num("par-hours");
    if (!Number.isFinite(cows) || cows < 0 || !Number.isFinite(hrs) || hrs <= 0) return;

    const rate = cows / hrs;
    const min100 = rate > 0 ? (100 / rate) * 60 : 0;
    setText("out-par-rate", fmt(rate, 1));
    setText("out-par-min100", fmt(min100, 1));
  }

  function calcCalfCold() {
    const bw = num("cold-bw");
    const tCrit = num("cold-tcrit");
    const tAmb = num("cold-tamb");
    if (!Number.isFinite(bw) || bw <= 0 || !Number.isFinite(tCrit) || !Number.isFinite(tAmb)) return;

    const diff = tAmb >= tCrit ? 0 : tCrit - tAmb;
    const bw075 = Math.pow(bw, 0.75);
    const me = bw075 * 0.0027 * diff;
    const ne = bw075 * 0.00215 * diff;

    setText("out-cold-me", `${fmt(me, 3)}`);
    setText("out-cold-ne", `${fmt(ne, 3)}`);
  }

  function recalcAll() {
    calcConversions();
    calcMilk();
    calcDmi();
    calcRation();
    calcForage();
    calcPsps();
    calcSilo();
    calcGrazing();
    calcWater();
    calcCalfWater();
    calcThi();
    calcSoaker();
    calcComfort();
    calcLameness();
    calcFootbath();
    calcRepro();
    calcParlor();
    calcCalfCold();
  }

  /* -------------------- Initialization -------------------- */
  function init() {
    buildPspsInputs();

    const printDate = $("print-date");
    if (printDate) {
      printDate.textContent = new Date().toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
    }

    // Restore persisted values (migrate legacy "weight" key -> "mass")
    const saved = loadState();
    let savedCat = saved.fields && saved.fields["gconv-category"] ? saved.fields["gconv-category"] : "length";
    if (savedCat === "weight") savedCat = "mass";
    if (saved.fields) saved.fields["gconv-category"] = savedCat;
    if (!GCONV_DATA[savedCat]) savedCat = "length";
    if ($("gconv-category")) $("gconv-category").value = savedCat;
    populateGconvUnits(
      savedCat,
      saved.fields && saved.fields["gconv-left-unit"],
      saved.fields && saved.fields["gconv-right-unit"]
    );

    if (saved.fields) {
      Object.entries(saved.fields).forEach(([id, val]) => {
        const el = $(id);
        if (el) el.value = val;
      });
    }
    if (saved.activeTab && $("panel-" + saved.activeTab)) {
      activateTab(saved.activeTab);
    }

    // Category switch populates matching units & converts cleanly
    const gconvCat = $("gconv-category");
    if (gconvCat) {
      gconvCat.addEventListener("change", () => {
        populateGconvUnits(gconvCat.value);
        calcConversions("left");
        saveState();
      });
    }

    // Tab clicks
    document.querySelectorAll(".toolkit-tab").forEach((btn) => {
      btn.addEventListener("click", () => activateTab(btn.getAttribute("data-tab")));
    });

    // Live input listeners
    document.addEventListener("input", (e) => {
      if (e.target.id === "gconv-right-val") {
        calcConversions("right");
        saveState();
        return;
      }
      if (e.target.id === "gconv-left-val") {
        calcConversions("left");
        saveState();
        return;
      }
      if (e.target.matches(".tk-input, .tk-select, .gconv-unit-select")) {
        recalcAll();
        saveState();
      }
    });
    document.addEventListener("change", (e) => {
      if (e.target.matches(".tk-input, .tk-select, .gconv-unit-select")) {
        recalcAll();
        saveState();
      }
    });

    // Copy summary / recipe buttons
    document.querySelectorAll("[data-copy-target]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const src = $(btn.getAttribute("data-copy-target"));
        if (!src) return;
        const text = src.textContent.trim();
        try {
          await navigator.clipboard.writeText(text);
          showToast("Copied to clipboard.");
        } catch (_) {
          const ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
          showToast("Copied to clipboard.");
        }
      });
    });

    // Print active section
    const printModuleBtn = $("btn-print-module");
    if (printModuleBtn) {
      printModuleBtn.addEventListener("click", () => {
        document.body.classList.remove("print-single-card");
        document.querySelectorAll(".is-print-target").forEach((el) => el.classList.remove("is-print-target"));
        window.print();
      });
    }

    // Print individual recipe/table card
    document.querySelectorAll("[data-print-card]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = $(btn.getAttribute("data-print-card"));
        if (!target) return;
        const card = target.closest(".calc-card") || target;
        document.body.classList.add("print-single-card");
        document.querySelectorAll(".is-print-target").forEach((el) => el.classList.remove("is-print-target"));
        card.classList.add("is-print-target");
        window.print();
        setTimeout(() => {
          document.body.classList.remove("print-single-card");
          card.classList.remove("is-print-target");
        }, 400);
      });
    });

    // Reset defaults
    const resetBtn = $("btn-reset-defaults");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        localStorage.removeItem(STORAGE_KEY);
        window.location.reload();
      });
    }

    recalcAll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
