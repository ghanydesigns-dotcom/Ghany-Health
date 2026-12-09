// Every result carries WHEN it was collected, WHEN it was resulted, and WHICH lab, via its panel.
// R(panel, value [, low, high]) -> optional low/high override the metric range for that one result
// (used where a lab prints its own reference range; null = no bound on that side).
// Times are local (Egypt) as printed on the reports.
const PANELS = {
  D1c: { lab: "Al Mokhtabar", kind: "Chemistry", col: "2025-12-26T13:57:39", res: "2025-12-26T17:52:34" },
  D1h: { lab: "Al Mokhtabar", kind: "Hematology", col: "2025-12-26T13:57:39", res: "2025-12-26T16:55:50" },
  L2h: { lab: "Louran Hospital", kind: "Hematology", col: "2026-07-20T11:54:00", res: "2026-07-20T12:06:00" },
  L2c: { lab: "Louran Hospital", kind: "Chemistry", col: "2026-07-20T11:54:00", res: "2026-07-20T12:16:00" },
  A3c: { lab: "Al Mokhtabar", kind: "Chemistry", col: "2026-08-20T12:50:52", res: "2026-08-20T19:56:59" },
  A3h: { lab: "Al Mokhtabar", kind: "Hematology", col: "2026-08-20T12:50:53", res: "2026-08-20T20:52:37" },
  A3u: { lab: "Al Mokhtabar", kind: "Urine", col: "2026-08-20T12:50:51", res: "2026-08-20T14:23:25" },
  S4c: { lab: "Al Mokhtabar", kind: "Chemistry", col: "2026-09-21T09:26:23", res: "2026-09-21T18:09:04" }
};
const R = (p, v, lo, hi) => [PANELS[p].col.slice(0, 10), v, lo, hi, PANELS[p]];

window.LAB_DATA = {
  metrics: [
    // ---------- Lipids ----------
    { id: "tc", name: "Total Cholesterol", unit: "mg/dL", category: "Lipids", low: null, high: 200,
      results: [R("D1c",256), R("A3c",237)] },
    { id: "ldl", name: "LDL Cholesterol", unit: "mg/dL", category: "Lipids", low: null, high: 100,
      results: [R("D1c",181), R("A3c",167)] },
    { id: "hdl", name: "HDL Cholesterol", unit: "mg/dL", category: "Lipids", low: 40, high: 60,
      results: [R("D1c",46), R("A3c",40)] },
    { id: "tg", name: "Triglycerides", unit: "mg/dL", category: "Lipids", low: null, high: 150,
      results: [R("D1c",156), R("A3c",161)] },
    { id: "nonhdl", name: "Non-HDL Cholesterol", unit: "mg/dL", category: "Lipids", low: null, high: 130,
      results: [R("D1c",210), R("A3c",197)] },
    { id: "ratio", name: "Cholesterol / HDL Ratio", unit: "", category: "Lipids", low: null, high: 4.4,
      results: [R("D1c",5.59), R("A3c",5.93)] },
    { id: "vldl", name: "VLDL Cholesterol", unit: "mg/dL", category: "Lipids", low: null, high: 30,
      results: [R("D1c",29), R("A3c",30)] },

    // ---------- Metabolic / thyroid ----------
    { id: "hba1c", name: "HbA1c", unit: "%", category: "Metabolic", low: null, high: 5.6,
      note: "Lab range: normal below 5.7, prediabetes 5.7-6.4. The Dec 2025 report lists a previous HbA1c of 6.0 (date not printed).",
      results: [R("D1c",5.0), R("A3c",5.2)] },
    { id: "tsh", name: "TSH", unit: "uIU/mL", category: "Thyroid", low: 0.55, high: 4.78,
      results: [R("A3c",2.08)] },

    // ---------- Vitamins & iron ----------
    { id: "vitd", name: "Vitamin D (25-OH)", unit: "ng/mL", category: "Vitamins & Iron", low: 30, high: 100,
      note: "Report scale: deficient <20, insufficient 20-<30, sufficient 30-100. The Al Mokhtabar portal lists 20-100 as its range, so it shows 23.2 as normal; the printed report calls it insufficient.",
      results: [R("D1c",20.5), R("A3c",23.2)] },
    { id: "b12", name: "Vitamin B12", unit: "pg/mL", category: "Vitamins & Iron", low: 211, high: 911,
      results: [R("D1c",264)] },
    { id: "ferritin", name: "Ferritin", unit: "ng/mL", category: "Vitamins & Iron", low: 30, high: 400,
      results: [R("D1c",267), R("A3c",296)] },
    { id: "iron", name: "Serum Iron", unit: "ug/dL", category: "Vitamins & Iron", low: 33, high: 193,
      results: [R("A3c",85.5)] },

    // ---------- Blood count (Louran values carry Louran's own ranges) ----------
    { id: "hgb", name: "Hemoglobin", unit: "g/dL", category: "Blood count", low: 12.5, high: 17.5,
      note: "Louran's report prints the unit as mg/dl; treated as g/dL.",
      results: [R("D1h",14.5), R("L2h",13.5,13.0,17.0), R("A3h",14.1)] },
    { id: "hct", name: "Hematocrit", unit: "%", category: "Blood count", low: 41, high: 52,
      results: [R("D1h",40.5), R("L2h",39.8,40,50), R("A3h",41.9)] },
    { id: "rbc", name: "RBC Count", unit: "M/cmm", category: "Blood count", low: 4.5, high: 5.9,
      results: [R("D1h",4.99), R("L2h",4.73,4.5,5.5), R("A3h",4.84)] },
    { id: "mcv", name: "MCV", unit: "fL", category: "Blood count", low: 80, high: 100,
      results: [R("D1h",81.2), R("L2h",84.1,83,101), R("A3h",86.6)] },
    { id: "mch", name: "MCH", unit: "pg", category: "Blood count", low: 27, high: 33,
      results: [R("D1h",29.1), R("L2h",28.5,27,32), R("A3h",29.1)] },
    { id: "mchc", name: "MCHC", unit: "g/dL", category: "Blood count", low: 31, high: 37,
      results: [R("D1h",35.8), R("L2h",33.9,31.5,34.5), R("A3h",33.7)] },
    { id: "rdw", name: "RDW-CV", unit: "%", category: "Blood count", low: 11.5, high: 15,
      results: [R("D1h",12.4), R("L2h",12.5,11.6,14), R("A3h",13.4)] },
    { id: "plt", name: "Platelets", unit: "K/cmm", category: "Blood count", low: 150, high: 450,
      results: [R("D1h",235), R("L2h",180,150,410), R("A3h",214)] },
    { id: "wbc", name: "WBC", unit: "K/cmm", category: "Blood count", low: 4, high: 11,
      results: [R("D1h",6.1), R("L2h",6.39,4,10), R("A3h",6.9)] },

    // ---------- White-cell differential ----------
    { id: "neutp", name: "Neutrophils %", unit: "%", category: "Differential", low: 40, high: 75,
      results: [R("D1h",47.9), R("L2h",64,35,75), R("A3h",47.5)] },
    { id: "staffp", name: "Staff (band) %", unit: "%", category: "Differential", low: null, high: null,
      results: [R("D1h",4), R("L2h",4), R("A3h",4)] },
    { id: "segp", name: "Segmented %", unit: "%", category: "Differential", low: null, high: null,
      results: [R("D1h",43.9), R("L2h",60), R("A3h",43.5)] },
    { id: "lymph", name: "Lymphocytes %", unit: "%", category: "Differential", low: 20, high: 45,
      note: "20 Aug 2026 value is just above range; the lab commented relative lymphocytosis, follow-up recommended.",
      results: [R("D1h",43.3), R("L2h",28.2,20,45), R("A3h",45.2)] },
    { id: "monop", name: "Monocytes %", unit: "%", category: "Differential", low: 1, high: 10,
      results: [R("D1h",5.7), R("L2h",7,2,8), R("A3h",5.6)] },
    { id: "eosp", name: "Eosinophils %", unit: "%", category: "Differential", low: 1, high: 6,
      results: [R("D1h",2.6), R("L2h",0.3,1,6), R("A3h",1.4)] },
    { id: "basop", name: "Basophils %", unit: "%", category: "Differential", low: 0, high: 1,
      results: [R("D1h",0.5), R("L2h",0.5,0,1), R("A3h",0.3)] },
    { id: "neuta", name: "Neutrophils (abs)", unit: "x10^9/L", category: "Differential", low: 2, high: 7,
      results: [R("D1h",2.92), R("L2h",4.09,2,7), R("A3h",3.29)] },
    { id: "staffa", name: "Staff (abs)", unit: "x10^9/L", category: "Differential", low: null, high: null,
      results: [R("D1h",0.24), R("A3h",0.28)] },
    { id: "sega", name: "Segmented (abs)", unit: "x10^9/L", category: "Differential", low: null, high: null,
      results: [R("D1h",2.68), R("A3h",3.01)] },
    { id: "lympha", name: "Lymphocytes (abs)", unit: "x10^9/L", category: "Differential", low: 1, high: 4.8,
      results: [R("D1h",2.64), R("L2h",1.8,1,3.5), R("A3h",3.13)] },
    { id: "monoa", name: "Monocytes (abs)", unit: "x10^9/L", category: "Differential", low: 0.2, high: 1,
      results: [R("D1h",0.35), R("L2h",0.45,0.2,1.0), R("A3h",0.39)] },
    { id: "eosa", name: "Eosinophils (abs)", unit: "x10^9/L", category: "Differential", low: 0.1, high: 0.45,
      results: [R("D1h",0.16), R("L2h",0.02,0.02,0.5), R("A3h",0.10)] },
    { id: "basoa", name: "Basophils (abs)", unit: "x10^9/L", category: "Differential", low: 0, high: 0.1,
      results: [R("D1h",0.03), R("L2h",0.03,0.02,0.10), R("A3h",0.02)] },

    // ---------- Liver ----------
    { id: "alt", name: "ALT (SGPT)", unit: "U/L", category: "Liver", low: null, high: 41,
      results: [R("D1c",12), R("A3c",10)] },
    { id: "ast", name: "AST (SGOT)", unit: "U/L", category: "Liver", low: null, high: 40,
      results: [R("A3c",14)] },

    // ---------- Kidney & electrolytes ----------
    { id: "creat", name: "Creatinine", unit: "mg/dL", category: "Kidney & electrolytes", low: 0.7, high: 1.3,
      results: [R("A3c",0.83)] },
    { id: "uric", name: "Uric Acid", unit: "mg/dL", category: "Kidney & electrolytes", low: 3.4, high: 7,
      results: [R("A3c",6.3)] },
    { id: "ica", name: "Ionized Calcium", unit: "mmol/L", category: "Kidney & electrolytes", low: 1.12, high: 1.32,
      results: [R("A3c",1.18)] },
    { id: "ca", name: "Calcium", unit: "mg/dL", category: "Kidney & electrolytes", low: 8.6, high: 10.2,
      results: [R("A3c",9.2)] },
    { id: "mg", name: "Magnesium", unit: "mg/dL", category: "Kidney & electrolytes", low: 1.6, high: 2.6,
      results: [R("A3c",2.2)] },
    { id: "na", name: "Sodium", unit: "mmol/L", category: "Kidney & electrolytes", low: 136, high: 145,
      results: [R("L2c",138,135,150), R("A3c",142)] },
    { id: "k", name: "Potassium", unit: "mmol/L", category: "Kidney & electrolytes", low: 3.5, high: 5.5,
      results: [R("L2c",4.4,3.5,5.2), R("A3c",4.1)] },

    // ---------- Urine (numeric items; the full list is in the history tab) ----------
    { id: "usg", name: "Urine Specific Gravity", unit: "", category: "Urine", low: 1.005, high: 1.025,
      results: [R("A3u",1.025)] },
    { id: "uph", name: "Urine pH (reaction)", unit: "", category: "Urine", low: 4, high: 8,
      results: [R("A3u",5.0)] },
    { id: "uvol", name: "Urine Volume", unit: "mL", category: "Urine", low: null, high: null,
      results: [R("A3u",10.0)] },

    // ---------- Cardiac & clotting ----------
    { id: "cpk", name: "CPK", unit: "U/L", category: "Cardiac & clotting", low: 39, high: 308,
      results: [R("S4c",81)] },
    { id: "ddimer", name: "D-Dimer", unit: "ng/mL", category: "Cardiac & clotting", low: null, high: 500,
      results: [R("L2h",125)] }
  ],

  // Text-only results and report comments. details = [test, result, reference]
  history: [
    { date: "2026-09-21", time: "09:26", type: "Labs", title: "CPK",
      notes: "Al Mokhtabar. Collected 09:26, resulted 18:09.",
      details: [["Creatine phosphokinase (CPK)", "81 U/L", "39-308"]] },
    { date: "2026-08-20", time: "12:50", type: "Labs", title: "Full panel and urine analysis",
      notes: "Al Mokhtabar. Collected 12:50; urine resulted 14:23, chemistry 19:56, CBC 20:52. CBC comment: relative lymphocytosis, follow-up recommended.",
      details: [
        ["Urine colour", "Yellow", "Yellow"], ["Urine aspect", "Slightly turbid", "Clear"],
        ["Urine volume", "10.0 mL", ""], ["Urine reaction (pH)", "5.0", "4-8"],
        ["Urine specific gravity", "1.025", "1.005-1.025"], ["Nitrite", "Negative", "Negative"],
        ["Albumin / protein", "Negative", "Negative"], ["Sugar / glucose", "Negative", "Negative"],
        ["Acetone / ketones", "Negative", "Negative"], ["Bile salts", "Negative", "Negative"],
        ["Bile pigments", "Negative", "Negative"], ["Urobilinogen", "Normal trace", "Normal trace"],
        ["Leukocyte esterase", "Negative", "Negative"], ["RBCs", "2-4 /HPF", "0-5"],
        ["Pus cells", "2-4 /HPF", "0-5"], ["Epithelial cells", "Nil", "Nil"], ["Casts", "Nil", "Nil"],
        ["Ova", "Nil", "Nil"], ["Crystals", "Few calcium oxalate", "Nil"], ["Mucus", "Some", "Nil"],
        ["Yeast cells", "Nil", "Nil"], ["Trichomonas vaginalis", "Nil", "Nil"]
      ] },
    { date: "2026-07-20", time: "11:54", type: "Visit", title: "Louran Hospital, clinic ER services",
      notes: "Collected 11:54; CBC resulted 12:06, chemistry 12:16. Numeric results are on the Results tab with Louran's own reference ranges.",
      details: [
        ["Troponin (1)", "less than 0.01", "Negative: less than 0.1"],
        ["Peripheral blood", "Normal counts for age and sex; platelets normal", ""],
        ["Flagged low by the lab", "Hematocrit 39.8 %, eosinophils 0.3 %", ""]
      ] },
    { date: "2025-12-26", time: "13:57", type: "Labs", title: "Lipids, HbA1c, ALT, ferritin, B12, vitamin D, CBC",
      notes: "Al Mokhtabar. Collected 13:57; CBC resulted 16:55, chemistry 17:52. CBC comment: normal blood picture.",
      details: [["Previous HbA1c on report", "6.0 %", "date not printed"]] }
  ]
};
