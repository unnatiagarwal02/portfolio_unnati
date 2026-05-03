// All site content lives here for easy iteration.

export const profile = {
  name: "Unnati Agarwal",
  shortName: "Unnati",
  role: "Data Scientist",
  specialization: "Healthcare & Insurance Analytics",
  location: "Phoenix, Arizona",
  status: "Open to 2026 new-grad & internship roles",
  email: "uagarwal0204@gmail.com",
  phone: "+1 (602) 554-8491",
  linkedin: "https://www.linkedin.com/in/unnatiagarwal02",
  linkedinLabel: "linkedin.com/in/unnatiagarwal02",

  // Hero copy
  tagline:
    "I build predictive models that turn millions of clinical and claims records into decisions clinicians and actuaries can act on.",

  // Headline metrics for hero strip
  metrics: [
    { value: "550K+", label: "Claims modeled" },
    { value: "$8.2M", label: "Projected savings" },
    { value: "0.89", label: "AUC fraud model" },
    { value: "28%", label: "More high-risk cases identified" },
  ],
};

export const about = {
  intro:
    "I'm a data scientist working at the intersection of biomedical informatics, payer analytics, and applied machine learning. My work spans CT imaging risk models at Mayo Clinic, claims-driven cost analytics at Blue Cross Blue Shield of Arizona, and full-stack ML pipelines that ship to production.",
  body:
    "I care about the parts of data science that don't show up in tutorials: feature decisions that survive a clinician's review, validation that holds up under actuarial scrutiny, and pipelines that don't quietly break the day after a stakeholder demo. I'm finishing my M.S. in Biomedical Informatics & Data Science at Arizona State University, where I've held a 4.00 GPA across statistical learning, disease prediction, and health policy coursework.",
  highlights: [
    {
      label: "Now",
      value: "Mayo Clinic — building CT segmentation + surgical risk models on 3,500+ patient scans.",
    },
    {
      label: "Recent",
      value:
        "BCBS Arizona — Medicaid utilization analysis on 1M+ records; high-cost cohort accounted for ~55% of program spend.",
    },
    {
      label: "Focus",
      value:
        "Claims analytics, risk stratification, ML interpretability (SHAP), and ETL pipelines on AWS.",
    },
  ],
};

export const featuredProjects = [
  {
    id: "fraud-detection",
    eyebrow: "Featured · Insurance ML",
    title: "Healthcare Claims Fraud Detection",
    blurb:
      "Replaced a rule-based fraud system with an interpretable XGBoost pipeline that surfaces 3× more flagged claims with a fraction of the false positives.",
    metrics: [
      { value: "0.89", label: "AUC" },
      { value: "91%", label: "Precision" },
      { value: "3×", label: "More fraud caught" },
      { value: "550K+", label: "Claims" },
    ],
    bullets: [
      "Engineered 40+ features across billing patterns, provider behavior, and claim frequency from raw ICD-10/CPT records.",
      "Tracked 15+ experiments in MLflow with versioned model registry and automated drift monitoring on >5% distribution shifts.",
      "Shipped real-time inference via FastAPI + Streamlit dashboard for a 5-person compliance team's daily review.",
      "SHAP interpretability layer turned every flag into a defensible, root-cause explanation.",
    ],
    stack: ["Python", "XGBoost", "MLflow", "SHAP", "FastAPI", "Streamlit", "AWS S3", "Docker"],
    accent: "rust",
  },
  {
    id: "surgical-risk",
    eyebrow: "Featured · Clinical ML · Mayo Clinic",
    title: "Surgical Risk Stratification on CT Imaging",
    blurb:
      "End-to-end clinical ML system combining CNN-based CT segmentation with a tabular risk model — flagging surgical candidates earlier than the prior workflow.",
    metrics: [
      { value: "0.84", label: "AUC" },
      { value: "28%", label: "More high-risk cases" },
      { value: "3,500", label: "Patient scans" },
      { value: "107", label: "Engineered features" },
    ],
    bullets: [
      "CNN segmentation pipeline for CT volumes paired with an XGBoost + SHAP risk model on engineered radiomic and clinical features.",
      "HIPAA-compliant ingestion → preprocessing → feature extraction → scoring pipeline integrated with Epic EHR via FHIR R4.",
      "Validation checkpoints at every stage so clinical outputs were trustworthy before stakeholder hand-off.",
      "Delivered model card, methodology docs, and clinical-stakeholder walkthroughs for governance approval.",
    ],
    stack: ["Python", "PyTorch", "XGBoost", "SHAP", "FHIR R4", "Epic EHR", "FastAPI"],
    accent: "sage",
  },
  {
    id: "churn",
    eyebrow: "Featured · Payer Analytics · BCBS Arizona",
    title: "Member Churn & Retention Analytics",
    blurb:
      "Multi-source member churn model + A/B testing framework that quantified $2.7M in retained annual premium across three intervention cohorts.",
    metrics: [
      { value: "0.86", label: "AUC" },
      { value: "$2.7M", label: "Retained premium" },
      { value: "200K+", label: "Members" },
      { value: "4", label: "Joined data sources" },
    ],
    bullets: [
      "Joined enrollment, claims, pharmacy, and customer service data into a single member-level analytical schema.",
      "XGBoost churn model with SHAP attribution shared directly with actuarial partners for retention strategy.",
      "A/B framework iterated across 8 feature versions and 3 retention cohorts; productized as dual dashboards (R Shiny for actuaries, Streamlit for ops).",
    ],
    stack: ["Python", "R Shiny", "SQL", "XGBoost", "SHAP", "Streamlit", "A/B Testing"],
    accent: "rust",
  },
];

export const otherProjects = [
  {
    title: "Real-Time Anomaly Detection Pipeline",
    blurb:
      "Production-grade ETL on 1M+ daily records with Isolation Forest anomaly detection — 92% accuracy, <2% false positive rate, 50% less manual review.",
    stack: ["PySpark", "Airflow", "Kafka", "AWS Glue", "Redshift"],
  },
  {
    title: "ICU Signal Quality on MIMIC-III",
    blurb:
      "End-to-end pipeline on MIMIC-III waveforms — FFT, band power, and entropy features feeding an Isolation Forest for clinical signal monitoring.",
    stack: ["MNE-Python", "SciPy", "scikit-learn", "Streamlit"],
  },
  {
    title: "Medicaid Cost-Driver Analysis",
    blurb:
      "Exploratory analysis on 1M+ Medicaid records — top 5% high-cost cohort accounted for ~55% of program spend; executive dashboards followed.",
    stack: ["SQL", "Python", "Tableau"],
  },
];

export const experience = [
  {
    company: "Mayo Clinic",
    role: "Biomedical Data Science Intern",
    location: "Phoenix, AZ",
    period: "May 2025 — Present",
    bullets: [
      "Built CNN-based CT segmentation models and a downstream surgical risk stratification model on 3,500+ patient scans.",
      "Designed a HIPAA-compliant Python pipeline integrated with Epic EHR via FHIR R4 — ingestion, preprocessing, feature extraction, scoring.",
      "Achieved 0.84 AUC on the risk model, identifying 28% more high-risk surgical candidates than prior workflow.",
    ],
  },
  {
    company: "Blue Cross Blue Shield of Arizona",
    role: "Data Science Intern · Analytics & Data Science",
    location: "Phoenix, AZ",
    period: "Oct 2025 — Dec 2025",
    bullets: [
      "Analyzed 1M+ Medicaid administrative records; top 5% high-cost cohort accounted for ~55% of program spend.",
      "Built churn prediction (0.86 AUC) and fraud detection (0.89 AUC) models; projected $8.2M in annual savings, presented to senior leadership.",
      "Productized findings as dual self-service dashboards (R Shiny + Streamlit) and a financial model for cost-containment planning.",
    ],
  },
  {
    company: "Arizona State University",
    role: "Graduate Student Assistant",
    location: "Phoenix, AZ",
    period: "Nov 2024 — Present",
    bullets: [
      "Support coursework and research workflows in biomedical informatics; collaborate with faculty on data analysis projects.",
    ],
  },
  {
    company: "GreyB",
    role: "Research Analyst",
    location: "Mohali, India",
    period: "Jul 2022 — Oct 2023",
    bullets: [
      "Delivered competitive intelligence and market trend analysis on healthcare technologies for biotech and pharma clients.",
      "Built financial models and ROI evaluations across multiple workstreams under tight deadlines.",
    ],
  },
  {
    company: "IIT Bombay",
    role: "Research Intern",
    location: "Mumbai, India",
    period: "Jun 2021 — Apr 2022",
    bullets: [
      "Co-authored a peer-reviewed paper on heterogeneous metabolic responses in high-grade gliomas (Neuro-Oncology Advances, 2023).",
    ],
  },
];

export const education = [
  {
    school: "Arizona State University",
    degree: "M.S. Biomedical Informatics & Data Science",
    period: "Aug 2024 — May 2026 (expected)",
    gpa: "4.00 / 4.00",
    coursework:
      "Machine Learning · Statistical Learning · Disease Prediction · Health Policy & Economics",
  },
  {
    school: "Lovely Professional University",
    degree: "B.Tech. Biotechnology",
    period: "2018 — 2022",
    gpa: "8.20 / 10.00",
    coursework: "Biotechnology · Molecular Biology · Bioinformatics",
  },
];

export const skills = [
  {
    category: "Modeling & Statistics",
    items: [
      "XGBoost",
      "scikit-learn",
      "SHAP",
      "Regression / Classification",
      "Hypothesis & A/B Testing",
      "Time-Series Forecasting",
      "Feature Engineering",
      "Model Validation",
    ],
  },
  {
    category: "Languages & Tools",
    items: ["Python", "SQL", "R", "SAS", "Pandas", "NumPy", "PyTorch", "Tidyverse"],
  },
  {
    category: "Cloud & Pipelines",
    items: [
      "AWS (S3, Glue, Redshift, Lambda)",
      "PySpark",
      "Apache Airflow",
      "Snowflake",
      "dbt",
      "MLflow",
      "Kafka",
      "FastAPI",
      "Docker",
    ],
  },
  {
    category: "Healthcare & BI",
    items: [
      "ICD-10 / CPT",
      "FHIR R4 API",
      "Epic EHR Integration",
      "HIPAA Compliance",
      "Risk Adjustment",
      "Tableau",
      "Power BI",
      "R Shiny",
      "Streamlit",
    ],
  },
];

export const recognition = [
  "Co-author, Neuro-Oncology Advances (2023) — proteomics of high-grade gliomas",
  "Co-author, review on PNIPAM hydrogels for biomedical applications",
  "Patent (filed): Air Purification Apparatus",
  "GreyB Stock Challenge — Winner",
];
