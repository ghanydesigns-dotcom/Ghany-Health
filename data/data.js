// Source: scanned lab reports. Collection dates: 2025-12-26 (Al Mokhtabar), 2026-07-20 (Louran Hospital ER),
// 2026-08-20 (Al Mokhtabar), 2026-09-21 (Al Mokhtabar).
// Reference ranges are the Al Mokhtabar ranges; Louran uses slightly different ones for a few CBC values.
// results: [date, value]. low/high = reference range (null when only one bound applies).
const R = (...a) => a;
window.LAB_DATA = {
  sample: false,
  metrics: [
    { id: "tc", name: "Total Cholesterol", unit: "mg/dL", category: "Lipids", low: null, high: 200,
      results: [R("2025-12-26",256), R("2026-08-20",237)] },
    { id: "ldl", name: "LDL Cholesterol", unit: "mg/dL", category: "Lipids", low: null, high: 100,
      results: [R("2025-12-26",181), R("2026-08-20",167)] },
    { id: "hdl", name: "HDL Cholesterol", unit: "mg/dL", category: "Lipids", low: 40, high: null,
      results: [R("2025-12-26",46), R("2026-08-20",40)] },
    { id: "tg", name: "Triglycerides", unit: "mg/dL", category: "Lipids", low: null, high: 150,
      results: [R("2025-12-26",156), R("2026-08-20",161)] },
    { id: "nonhdl", name: "Non-HDL Cholesterol", unit: "mg/dL", category: "Lipids", low: null, high: 130,
      results: [R("2025-12-26",210), R("2026-08-20",197)] },
    { id: "vldl", name: "VLDL Cholesterol", unit: "mg/dL", category: "Lipids", low: null, high: 30,
      results: [R("2025-12-26",29), R("2026-08-20",30)] },

    { id: "hba1c", name: "HbA1c", unit: "%", category: "Metabolic", low: null, high: 5.6,
      results: [R("2025-12-26",5.0), R("2026-08-20",5.2)] },
    { id: "tsh", name: "TSH", unit: "uIU/mL", category: "Thyroid", low: 0.55, high: 4.78,
      results: [R("2026-08-20",2.08)] },

    { id: "vitd", name: "Vitamin D (25-OH)", unit: "ng/mL", category: "Vitamins & Iron", low: 30, high: 100,
      results: [R("2025-12-26",20.5), R("2026-08-20",23.2)] },
    { id: "b12", name: "Vitamin B12", unit: "pg/mL", category: "Vitamins & Iron", low: 211, high: 911,
      results: [R("2025-12-26",264)] },
    { id: "ferritin", name: "Ferritin", unit: "ng/mL", category: "Vitamins & Iron", low: 30, high: 400,
      results: [R("2025-12-26",267), R("2026-08-20",296)] },
    { id: "iron", name: "Serum Iron", unit: "ug/dL", category: "Vitamins & Iron", low: 33, high: 193,
      results: [R("2026-08-20",85.5)] },

    { id: "hgb", name: "Hemoglobin", unit: "g/dL", category: "Blood count", low: 12.5, high: 17.5,
      results: [R("2025-12-26",14.5), R("2026-07-20",13.5), R("2026-08-20",14.1)] },
    { id: "hct", name: "Hematocrit", unit: "%", category: "Blood count", low: 41, high: 52,
      results: [R("2025-12-26",40.5), R("2026-07-20",39.8), R("2026-08-20",41.9)] },
    { id: "rbc", name: "RBC Count", unit: "M/cmm", category: "Blood count", low: 4.5, high: 5.9,
      results: [R("2025-12-26",4.99), R("2026-07-20",4.73), R("2026-08-20",4.84)] },
    { id: "mcv", name: "MCV", unit: "fL", category: "Blood count", low: 80, high: 100,
      results: [R("2025-12-26",81.2), R("2026-07-20",84.1), R("2026-08-20",86.6)] },
    { id: "plt", name: "Platelets", unit: "K/cmm", category: "Blood count", low: 150, high: 450,
      results: [R("2025-12-26",235), R("2026-07-20",180), R("2026-08-20",214)] },
    { id: "wbc", name: "WBC", unit: "K/cmm", category: "Blood count", low: 4, high: 11,
      results: [R("2025-12-26",6.1), R("2026-07-20",6.39), R("2026-08-20",6.9)] },
    { id: "lymph", name: "Lymphocytes", unit: "%", category: "Blood count", low: 20, high: 45,
      results: [R("2025-12-26",43.3), R("2026-07-20",28.2), R("2026-08-20",45.2)] },

    { id: "alt", name: "ALT (SGPT)", unit: "U/L", category: "Liver", low: null, high: 41,
      results: [R("2025-12-26",12), R("2026-08-20",10)] },
    { id: "ast", name: "AST (SGOT)", unit: "U/L", category: "Liver", low: null, high: 40,
      results: [R("2026-08-20",14)] },

    { id: "creat", name: "Creatinine", unit: "mg/dL", category: "Kidney & electrolytes", low: 0.7, high: 1.3,
      results: [R("2026-08-20",0.83)] },
    { id: "uric", name: "Uric Acid", unit: "mg/dL", category: "Kidney & electrolytes", low: 3.4, high: 7,
      results: [R("2026-08-20",6.3)] },
    { id: "ca", name: "Calcium", unit: "mg/dL", category: "Kidney & electrolytes", low: 8.6, high: 10.2,
      results: [R("2026-08-20",9.2)] },
    { id: "mg", name: "Magnesium", unit: "mg/dL", category: "Kidney & electrolytes", low: 1.6, high: 2.6,
      results: [R("2026-08-20",2.2)] },
    { id: "na", name: "Sodium", unit: "mmol/L", category: "Kidney & electrolytes", low: 135, high: 145,
      results: [R("2026-07-20",138), R("2026-08-20",142)] },
    { id: "k", name: "Potassium", unit: "mmol/L", category: "Kidney & electrolytes", low: 3.5, high: 5.2,
      results: [R("2026-07-20",4.4), R("2026-08-20",4.1)] },

    { id: "cpk", name: "CPK", unit: "U/L", category: "Cardiac & clotting", low: 39, high: 308,
      results: [R("2026-09-21",81)] },
    { id: "ddimer", name: "D-Dimer", unit: "ng/mL", category: "Cardiac & clotting", low: null, high: 500,
      results: [R("2026-07-20",125)] }
  ],
  history: [
    { date: "2026-09-21", type: "Labs", title: "CPK", notes: "Al Mokhtabar. 81 U/L, in range." },
    { date: "2026-08-20", type: "Labs", title: "Full panel: lipids, HbA1c, liver, kidney, iron, vitamin D, TSH, CBC, urine", notes: "Al Mokhtabar. Lab comment on CBC: relative lymphocytosis, follow-up recommended. Urine: few calcium oxalate crystals, some mucus, otherwise unremarkable." },
    { date: "2026-07-20", type: "Visit", title: "Louran Hospital, clinic ER services", notes: "CBC, D-dimer 125 (normal), troponin <0.01 (negative), sodium and potassium normal. Hematocrit and eosinophils flagged low by the lab." },
    { date: "2025-12-26", type: "Labs", title: "Lipids, HbA1c, ALT, ferritin, B12, vitamin D, CBC", notes: "Al Mokhtabar. Previous HbA1c on report: 6.0. CBC comment: normal blood picture." }
  ]
};
