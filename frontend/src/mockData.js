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
    title: "IVF Cycle Cancellation Risk Prediction Using Machine Learning",
    category: "Predictive Modeling & Clinical Decision Support",
    description: "Development and validation of interpretable machine learning models to predict IVF cycle cancellation risk from pre-treatment clinical characteristics.",
    image: "https://images.unsplash.com/photo-1738778344503-f6e0df318895?w=800&q=80",
    overview: "Comprehensive machine learning pipeline employing Logistic Regression, Random Forest, and Gradient Boosting with SHAP explainability, calibration analysis, and external validation on 200 independent patients to predict IVF cycle cancellation risk.",
    methodology: "Supervised machine learning with 5-fold cross-validation, SMOTE for class imbalance, comprehensive model evaluation including discrimination (ROC-AUC), calibration (Hosmer-Lemeshow, Brier score), SHAP-based interpretation, and external validation. Random Forest selected as optimal model (AUC=0.729 internal, 0.711 external).",
    sampleSize: "500 training patients + 200 external validation cohort (synthetic dataset)",
    duration: "Retrospective analysis with external validation",
    statisticalTests: [
      "Logistic Regression with Odds Ratios",
      "Random Forest Classifier (mtry tuning)",
      "Gradient Boosting Machine (GBM)",
      "ROC-AUC Analysis with Bootstrap CI",
      "SHAP Feature Importance & Individual Explanations",
      "Calibration Curves (val.prob)",
      "Hosmer-Lemeshow Goodness-of-Fit",
      "Brier Score",
      "External Validation",
      "SMOTE Sensitivity Analysis",
      "Feature Ablation Testing"
    ],
    keyFindings: [
      "Random Forest achieved best performance (AUC=0.729 internal, 0.711 external, sensitivity=0.821), outperforming Logistic Regression and GBM",
      "AMH emerged as strongest predictor across all models and SHAP analysis, with low AMH (<1.0 ng/mL) dramatically increasing cancellation risk",
      "SHAP values provided patient-level explanations, enabling clinician-facing communication ('Your AMH of 0.4 added +0.22 to risk score')",
      "External validation showed minimal performance drop (0.729→0.711 AUC), confirming model generalizability to independent patient cohorts",
      "GBM underperformed on this dataset (n=500), demonstrating that model selection is data-dependent and simpler models can outperform complex ones on smaller datasets",
      "Risk stratification identified 10.1% of cycles as high-risk (>70% cancellation probability), enabling targeted protocol modifications"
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

export const blogPosts = [
  {
    id: 1,
    slug: "understanding-ivf-success-rates",
    title: "Understanding IVF Success Rates: A Statistical Perspective",
    date: "2024-12-15",
    author: "StatZen Analytics Team",
    category: "IVF Research",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
    summary: "Explore how statistical analysis reveals the true factors behind IVF success rates and what clinics should measure to improve patient outcomes.",
    content: `
      <p>IVF success rates are often reported as a single percentage, but the reality is far more nuanced. Understanding these rates from a statistical perspective can help clinics improve outcomes and set realistic expectations for patients.</p>
      
      <h2>The Challenge with Simple Success Rates</h2>
      <p>A clinic reporting a "40% success rate" may sound promising, but this number can be misleading without proper context. Statistical analysis shows that success rates vary dramatically based on:</p>
      <ul>
        <li>Patient age (the strongest predictor)</li>
        <li>Ovarian reserve markers (AMH, AFC)</li>
        <li>Previous treatment history</li>
        <li>Embryo quality and stage</li>
        <li>Diagnosis and infertility factors</li>
      </ul>
      
      <h2>Age-Stratified Analysis</h2>
      <p>Our analysis of multi-center data reveals that age-stratified success rates provide far more accurate predictions. Women under 35 may see success rates above 50%, while those over 40 typically see rates below 20%. Reporting aggregated numbers masks these critical differences.</p>
      
      <h2>The Role of Predictive Modeling</h2>
      <p>Modern statistical techniques, including logistic regression and machine learning models, can predict individual patient success probabilities with greater accuracy than population averages. By incorporating multiple clinical and demographic factors, these models help clinicians provide personalized counseling.</p>
      
      <h2>Key Recommendations for Clinics</h2>
      <ul>
        <li>Report success rates stratified by age groups</li>
        <li>Include cumulative live birth rates across multiple cycles</li>
        <li>Track and report cycle cancellation rates</li>
        <li>Implement predictive models for patient counseling</li>
        <li>Regularly audit data quality and outcome definitions</li>
      </ul>
      
      <p>At StatZen Analytics, we help fertility clinics implement robust statistical frameworks for outcome tracking and reporting. Contact us to learn how data-driven insights can improve your clinical practice.</p>
    `
  },
  {
    id: 2,
    slug: "predictive-analytics-fertility-treatment",
    title: "Predictive Analytics in Fertility Treatment: Beyond Traditional Methods",
    date: "2024-12-08",
    author: "StatZen Analytics Team",
    category: "Predictive Modeling",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    summary: "Discover how machine learning and advanced statistical models are transforming fertility treatment planning and improving patient counseling.",
    content: `
      <p>Traditional fertility treatment planning relies heavily on clinical experience and basic demographic factors. However, advanced predictive analytics is revolutionizing how clinicians approach treatment decisions and patient counseling.</p>
      
      <h2>The Evolution of Fertility Prediction</h2>
      <p>Historically, fertility specialists used simple scoring systems or clinical judgment to predict treatment success. While valuable, these approaches have limitations in capturing complex interactions between multiple factors.</p>
      
      <h2>Machine Learning Approaches</h2>
      <p>Modern predictive models leverage machine learning algorithms that can identify subtle patterns in large datasets:</p>
      <ul>
        <li><strong>Random Forest Models:</strong> Excel at capturing non-linear relationships between clinical variables</li>
        <li><strong>Gradient Boosting:</strong> Provides high accuracy for outcome prediction</li>
        <li><strong>Neural Networks:</strong> Can model highly complex interactions in large datasets</li>
      </ul>
      
      <h2>Real-World Applications</h2>
      <p>We've successfully implemented predictive models for:</p>
      <ul>
        <li>IVF cycle cancellation risk assessment</li>
        <li>Optimal embryo transfer timing</li>
        <li>Ovarian response prediction</li>
        <li>Live birth probability estimation</li>
        <li>Treatment protocol optimization</li>
      </ul>
      
      <h2>Interpreting Model Predictions</h2>
      <p>One challenge with machine learning is interpretability. We use SHAP (SHapley Additive exPlanations) values to explain individual predictions, allowing clinicians to understand which factors drive each patient's risk score.</p>
      
      <h2>Implementation Considerations</h2>
      <p>Successful deployment of predictive models requires:</p>
      <ul>
        <li>High-quality, consistently collected data</li>
        <li>Regular model validation and recalibration</li>
        <li>Clinical integration and staff training</li>
        <li>Patient-friendly communication tools</li>
        <li>Ongoing monitoring of model performance</li>
      </ul>
      
      <p>Predictive analytics represents the future of personalized fertility medicine. Our team specializes in developing, validating, and implementing these tools in clinical practice.</p>
    `
  },
  {
    id: 3,
    slug: "data-quality-clinical-research",
    title: "Data Quality in Clinical Research: Why It Matters More Than You Think",
    date: "2024-12-01",
    author: "StatZen Analytics Team",
    category: "Data Quality",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
    summary: "Poor data quality can undermine even the best research studies. Learn the critical steps to ensure your clinical data is accurate, complete, and reliable.",
    content: `
      <p>In clinical research, data quality is often overlooked until problems arise during analysis. However, poor data quality can compromise study validity, delay publications, and lead to incorrect conclusions.</p>
      
      <h2>The Hidden Cost of Bad Data</h2>
      <p>Research shows that data quality issues account for significant delays in clinical trials and research projects. Common problems include:</p>
      <ul>
        <li>Missing or incomplete records</li>
        <li>Inconsistent variable definitions</li>
        <li>Data entry errors and typos</li>
        <li>Outliers and implausible values</li>
        <li>Lack of standardization across sites</li>
      </ul>
      
      <h2>Data Quality Dimensions</h2>
      <p>We assess data quality across six key dimensions:</p>
      <ul>
        <li><strong>Completeness:</strong> Are all required fields populated?</li>
        <li><strong>Accuracy:</strong> Do values reflect true measurements?</li>
        <li><strong>Consistency:</strong> Are definitions uniform across the dataset?</li>
        <li><strong>Validity:</strong> Do values fall within acceptable ranges?</li>
        <li><strong>Timeliness:</strong> Is data entered promptly and updated regularly?</li>
        <li><strong>Integrity:</strong> Are relationships between data points maintained?</li>
      </ul>
      
      <h2>Our Data Audit Process</h2>
      <p>A comprehensive data quality audit includes:</p>
      <ol>
        <li><strong>Initial Assessment:</strong> Overview of database structure and completeness</li>
        <li><strong>Validation Rules:</strong> Check for out-of-range values and logical inconsistencies</li>
        <li><strong>Cross-Field Validation:</strong> Verify relationships between related variables</li>
        <li><strong>Duplicate Detection:</strong> Identify potential duplicate records</li>
        <li><strong>Missing Data Analysis:</strong> Assess patterns and implications of missing values</li>
        <li><strong>Recommendations Report:</strong> Prioritized action items for improvement</li>
      </ol>
      
      <h2>Best Practices for Data Collection</h2>
      <ul>
        <li>Implement real-time validation rules in data entry systems</li>
        <li>Use standardized coding systems (ICD-10, SNOMED CT)</li>
        <li>Provide clear data dictionaries and training materials</li>
        <li>Schedule regular data quality reviews</li>
        <li>Establish audit trails for data modifications</li>
      </ul>
      
      <h2>Regulatory Requirements</h2>
      <p>For clinical trials and regulatory submissions, data quality is not optional. FDA and EMA guidelines require documented data verification processes and audit trails.</p>
      
      <p>Our Clinical Data Audit service helps research teams identify and resolve data quality issues before they impact study outcomes or regulatory submissions.</p>
    `
  },
  {
    id: 4,
    slug: "survival-analysis-oncology-research",
    title: "Survival Analysis in Oncology: Statistical Methods That Save Lives",
    date: "2024-11-24",
    author: "StatZen Analytics Team",
    category: "Biostatistics",
    image: "https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?w=800&q=80",
    summary: "From Kaplan-Meier curves to competing risks models, learn how survival analysis methods provide critical insights for cancer treatment research.",
    content: `
      <p>Survival analysis is the cornerstone of oncology research, providing essential tools for understanding treatment effectiveness, patient prognosis, and disease progression. Modern survival methods go far beyond simple Kaplan-Meier curves.</p>
      
      <h2>Why Standard Statistical Methods Fall Short</h2>
      <p>Cancer outcomes involve time-to-event data with unique characteristics:</p>
      <ul>
        <li>Not all patients experience the event during study follow-up (censoring)</li>
        <li>Follow-up times vary across patients</li>
        <li>Multiple competing outcomes may occur</li>
        <li>Biomarker values change over time</li>
      </ul>
      <p>Traditional statistical tests like t-tests or chi-square cannot properly handle these complexities.</p>
      
      <h2>Essential Survival Analysis Methods</h2>
      
      <h3>1. Kaplan-Meier Analysis</h3>
      <p>The foundational method for estimating survival probabilities over time. Kaplan-Meier curves provide intuitive visualizations of treatment differences and identify critical time points where survival curves diverge.</p>
      
      <h3>2. Cox Proportional Hazards Regression</h3>
      <p>The workhorse of multivariable survival analysis. Cox models estimate adjusted hazard ratios while controlling for confounding factors like age, stage, and comorbidities.</p>
      
      <h3>3. Competing Risks Analysis</h3>
      <p>Cancer patients may die from treatment complications, other diseases, or the cancer itself. Competing risks methods (Fine-Gray models) properly account for these multiple outcomes, preventing overestimation of cancer-specific mortality.</p>
      
      <h3>4. Time-Varying Covariates</h3>
      <p>Many clinical factors change during follow-up (biomarker levels, treatment adherence, disease progression). Time-varying Cox models incorporate these dynamic measurements to improve risk prediction.</p>
      
      <h3>5. Longitudinal Data Analysis</h3>
      <p>Mixed-effects models analyze repeated measurements of biomarkers or quality of life scores over time, helping identify treatment effects on disease trajectories.</p>
      
      <h2>Real-World Impact</h2>
      <p>Our oncology survival analyses have enabled:</p>
      <ul>
        <li>Identification of stage-specific treatment benefits</li>
        <li>Development of prognostic nomograms for patient counseling</li>
        <li>Evaluation of biomarker trajectories predicting outcomes</li>
        <li>Accurate risk stratification for clinical trial enrollment</li>
      </ul>
      
      <h2>Reporting Guidelines</h2>
      <p>High-quality survival analysis reporting should include:</p>
      <ul>
        <li>Clear definition of time zero and event of interest</li>
        <li>Censoring mechanism and follow-up procedures</li>
        <li>Assessment of proportional hazards assumption</li>
        <li>Multivariable model building strategy</li>
        <li>Model discrimination (C-statistic) and calibration</li>
      </ul>
      
      <p>Whether you're conducting clinical trials, registry studies, or retrospective analyses, rigorous survival analysis methods are essential for generating reliable evidence that informs cancer treatment decisions.</p>
    `
  }
];
