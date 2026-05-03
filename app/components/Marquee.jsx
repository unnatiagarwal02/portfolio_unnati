const items = [
  "Healthcare Analytics",
  "XGBoost",
  "FHIR R4",
  "ICD-10 / CPT",
  "Risk Stratification",
  "MLflow",
  "PySpark",
  "Epic EHR",
  "SHAP Interpretability",
  "Claims Modeling",
  "A/B Testing",
  "AWS",
];

export default function Marquee() {
  // Duplicate the array so the marquee loop is seamless.
  const repeated = [...items, ...items];

  return (
    <div className="relative py-8 border-y border-bone-100/10 bg-ink-900/40 overflow-hidden">
      {/* Edge fade masks */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-ink-950 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-ink-950 to-transparent z-10 pointer-events-none" />

      <div className="flex animate-marquee whitespace-nowrap will-change-transform">
        {repeated.map((item, i) => (
          <div key={i} className="flex items-center shrink-0">
            <span className="font-display italic text-3xl md:text-5xl text-bone-200/70 px-8">
              {item}
            </span>
            <span className="text-rust-500 text-2xl">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
