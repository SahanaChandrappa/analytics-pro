// Mock data for Statistical Consultancy Website

export const services = [
  {
    id: 1,
    title: "Clinical Data Audit",
    description: "Ensure your clinical and research data is accurate, consistent, and compliant with healthcare and regulatory standards.",
    icon: "ClipboardCheck",
    helpsWidth: [
      "Identifying inconsistencies and gaps in clinical, hospital, or research datasets",
      "Improving data reliability for analysis and reporting",
      "Supporting regulatory, audit, and publication requirements"
    ],
    features: [
      "Data quality assessment",
      "Regulatory compliance verification",
      "Database validation",
      "Audit trail documentation"
    ]
  },
  {
    id: 2,
    title: "Outcome Optimisation",
    description: "Improve patient and treatment outcomes through evidence-based analysis across fertility, clinical care, and healthcare research.",
    icon: "TrendingUp",
    helpsWidth: [
      "Understanding key factors affecting treatment success and patient outcomes",
      "Identifying areas for clinical and operational improvement",
      "Supporting data-driven decision-making"
    ],
    features: [
      "Outcome measure analysis",
      "Performance benchmarking",
      "Treatment effectiveness evaluation",
      "Quality improvement strategies"
    ]
  },
  {
    id: 3,
    title: "Performance Monitoring",
    description: "Track and evaluate key performance indicators across fertility clinics, hospitals, and healthcare operations.",
    icon: "Activity",
    helpsWidth: [
      "Monitoring performance over time",
      "Identifying trends and operational gaps",
      "Supporting continuous improvement"
    ],
    features: [
      "KPI dashboard development",
      "Continuous monitoring systems",
      "Performance trend analysis",
      "Actionable reporting"
    ]
  },
  {
    id: 4,
    title: "Predictive Modelling & Advanced Statistics",
    description: "Apply advanced statistical techniques and machine learning to predict outcomes and uncover patterns in fertility, clinical, and research data.",
    icon: "Brain",
    helpsWidth: [
      "Forecasting treatment success probabilities",
      "Identifying high-risk or high-impact factors",
      "Supporting proactive decision-making"
    ],
    features: [
      "Predictive model development",
      "Machine learning applications",
      "Risk stratification",
      "Data-driven forecasting"
    ]
  },
  {
    id: 5,
    title: "Survey, Questionnaire & Oncology Data Analysis",
    description: "Specialized analysis of patient-reported data and clinical datasets to extract meaningful insights.",
    icon: "ClipboardList",
    helpsWidth: [
      "Understanding patient experiences and satisfaction",
      "Analyzing questionnaire and survey data",
      "Evaluating oncology and treatment-related datasets"
    ],
    features: [
      "Survey design and statistical analysis",
      "Questionnaire data interpretation",
      "Oncology data analysis (survival and trends)",
      "Reporting and visualization"
    ]
  },
  {
    id: 6,
    title: "Publications & Research Support",
    description: "End-to-end statistical support for academic, clinical, and healthcare research projects.",
    icon: "FileText",
    helpsWidth: [
      "Designing robust research methodologies",
      "Ensuring accurate and reliable analysis",
      "Preparing results for publication"
    ],
    features: [
      "Statistical methodology design",
      "Data analysis for publications",
      "Results interpretation",
      "Manuscript review support"
    ]
  }
];

export const caseStudies = [
  {
    id: 1,
    slug: "ivf-success-predictors",
    title: "IVF Success Rate Predictors Analysis",
    category: "Fertility Research",
    description: "Statistical analysis identifying key factors influencing IVF treatment success rates.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
    overview: "This study examines multiple variables affecting IVF success rates including age, BMI, hormone levels, and treatment protocols.",
    methodology: "Retrospective cohort study using logistic regression and survival analysis.",
    sampleSize: "500 treatment cycles",
    duration: "24 months",
    statisticalTests: [
      "Logistic Regression Analysis",
      "Chi-square Tests",
      "ROC Curve Analysis",
      "Multivariate Analysis"
    ],
    keyFindings: [
      "Maternal age showed strongest correlation with success rates (p<0.001)",
      "AMH levels significantly predicted ovarian response (p<0.01)",
      "Protocol optimization improved success rates by 15%"
    ]
  },
  {
    id: 4,
    slug: "ivf-performance-dashboard",
    title: "IVF Multi-Center Performance Analytics Dashboard",
    category: "Healthcare Analytics",
    description: "Interactive analytics dashboard for monitoring and comparing IVF outcomes across multiple centers.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    overview: "A comprehensive analytics platform enabling real-time performance tracking, center benchmarking, and data-driven clinical decision support.",
    methodology: "Dashboard development with multi-dimensional data aggregation and interactive visualization.",
    sampleSize: "700 simulated treatment cycles",
    duration: "24 months",
    statisticalTests: [
      "Descriptive Statistics",
      "Performance Benchmarking",
      "Trend Analysis",
      "Cohort Segmentation"
    ],
    keyFindings: [
      "Center-wise performance comparison revealed 5.6% variance in success rates",
      "Age and embryo quality emerged as strongest predictors",
      "Doctor-level benchmarking enabled best practice sharing",
      "Interactive filtering supports rapid root-cause analysis"
    ]
  },
  {
    id: 5,
    slug: "patient-satisfaction-analysis",
    title: "Healthcare Patient Satisfaction Questionnaire Analysis",
    category: "Healthcare Quality Research",
    description: "Comprehensive statistical analysis of patient satisfaction survey data to identify key drivers of healthcare experience.",
    image: "https://images.unsplash.com/photo-1758691461990-03b49d969495?w=800&q=80",
    overview: "This study analyzes patient satisfaction questionnaire data using advanced statistical methods to identify critical factors influencing patient experience, satisfaction drivers, and areas for quality improvement across hospital departments and branches.",
    methodology: "Cross-sectional survey analysis with reliability testing, factor analysis, and multivariate regression modeling.",
    sampleSize: "850 patient responses",
    duration: "12 months",
    statisticalTests: [
      "Descriptive Statistics",
      "Cronbach's Alpha (Reliability)",
      "Exploratory Factor Analysis",
      "Chi-square Tests",
      "One-way ANOVA",
      "Multiple Linear Regression"
    ],
    keyFindings: [
      "Doctor communication emerged as strongest predictor of overall satisfaction (β=0.52, p<0.001)",
      "High internal consistency achieved (Cronbach's α=0.89)",
      "Waiting time significantly impacts satisfaction scores (p<0.001)",
      "Significant departmental differences identified (F=12.4, p<0.001)"
    ]
  },
  {
    id: 6,
    slug: "ivf-cancellation-risk",
    title: "IVF Cycle Cancellation Risk Analysis",
    category: "Predictive Modeling & Clinical Decision Support",
    description: "Machine learning model to predict IVF cycle cancellation risk for early intervention and improved clinical outcomes.",
    image: "https://images.unsplash.com/photo-1738778344503-f6e0df318895?w=800&q=80",
    overview: "Development of a predictive risk model for IVF cycle cancellations using clinical parameters. Employs logistic regression, random forest, and gradient boosting with calibration analysis and SHAP explainability to support clinical decision-making.",
    methodology: "Supervised machine learning with cross-validation, SMOTE for class imbalance, and comprehensive model evaluation including discrimination, calibration, and feature importance analysis.",
    sampleSize: "850 simulated treatment cycles",
    duration: "24 months retrospective analysis",
    statisticalTests: [
      "Logistic Regression",
      "Random Forest Classifier",
      "Gradient Boosting Machine",
      "ROC-AUC Analysis",
      "Calibration Curves",
      "SHAP Explainability"
    ],
    keyFindings: [
      "Gradient Boosting achieved ROC-AUC of 0.82, indicating strong discriminative performance",
      "AMH emerged as strongest predictor (SHAP importance: 0.38), followed by AFC (0.29)",
      "Model well-calibrated (Brier score: 0.14), suitable for risk probability interpretation",
      "Risk stratification identified 23% of cycles as high-risk (>70% cancellation probability)"
    ]
  },
  {
    id: 7,
    slug: "oncology-survival-analysis",
    title: "Advanced Oncology Survival and Longitudinal Biomarker Analysis",
    category: "Biostatistics & Clinical Research",
    description: "Comprehensive multi-method survival analysis employing Kaplan-Meier, Cox PH, competing risks, time-varying covariates, and mixed-effects modeling.",
    image: "https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?w=800&q=80",
    overview: "Sequential application of five advanced statistical methods to address complex clinical questions in early-stage oncology. Combines survival estimation, multivariable hazard modeling, competing risk analysis, time-dependent biomarker effects, and longitudinal trajectory analysis.",
    methodology: "Retrospective cohort study (n=600) utilizing Kaplan-Meier estimation, Cox proportional hazards regression, Fine-Gray competing risks models, time-varying covariate analysis, and linear mixed-effects models for repeated biomarker measurements.",
    sampleSize: "600 simulated patients across treatment groups",
    duration: "Up to 10 years follow-up with longitudinal biomarker measurements",
    statisticalTests: [
      "Kaplan-Meier Survival Estimation with Log-rank Test",
      "Cox Proportional Hazards Regression (Multivariable)",
      "Fine-Gray Competing Risks Analysis",
      "Time-varying Cox Models (Counting Process Format)",
      "Linear Mixed-Effects Models with Random Slopes",
      "Cumulative Incidence Functions"
    ],
    keyFindings: [
      "Stage II patients demonstrated significantly reduced overall survival with median survival curves diverging from 18 months (Log-rank p<0.001)",
      "Multivariable Cox analysis identified stage, grade, receptor status, and positive lymph nodes as independent mortality predictors (C-statistic: 0.78)",
      "Competing risks analysis revealed 15% of deaths attributable to other causes, preventing overestimation of cancer-specific mortality",
      "Time-varying biomarker analysis showed rising CA 15-3 independently predicted subsequent death (HR=1.04 per U/mL, p<0.001)",
      "Combined treatment significantly altered biomarker trajectories with 40% greater decline vs untreated patients (treatment×time interaction p<0.001)"
    ]
  }
];

export const consultantInfo = {
  mission: "To provide expert statistical consulting services that empower healthcare professionals and researchers to make data-driven decisions, with specialized focus on IVF research and fertility outcomes.",
  experience: "3+ years of hands-on experience as a biostatistician in leading fertility hospitals",
  expertise: [
    "Biostatistics in reproductive medicine and fertility research",
    "IVF treatment outcome analysis and optimization",
    "Clinical trial design and analysis",
    "Data quality assurance and regulatory compliance",
    "Advanced statistical modeling and predictive analytics"
  ],
  approach: "I combine rigorous statistical methodology with practical insights from working directly in fertility hospital settings. My goal is to help clinicians and researchers transform complex data into clear, actionable insights that improve patient outcomes.",
  background: "Having worked extensively with fertility clinics, I understand the unique challenges of reproductive medicine research. My experience spans treatment optimization, outcome prediction, and quality improvement initiatives."
};

export const stats = [
  { number: "3+", label: "Years Experience in Fertility Hospital Analytics" },
  { number: "Multiple", label: "Clinical Projects across IVF and patient data analysis" },
  { number: "Specialized", label: "Expertise in reproductive health data" },
  { number: "Advanced", label: "Analytics for IVF outcomes and reporting" }
];
