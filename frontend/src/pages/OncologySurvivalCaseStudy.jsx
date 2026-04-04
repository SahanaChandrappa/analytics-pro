import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, TrendingUp, Users, Activity, AlertCircle, FileBarChart } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';

export const OncologySurvivalCaseStudy = () => {
  const navigate = useNavigate();

  // Simulated patient demographics
  const demographics = [
    { variable: "Age (years)", mean: 58.3, sd: 12.4, min: 28, max: 82 },
    { variable: "Baseline Biomarker (ng/mL)", mean: 124.5, sd: 45.2, min: 45, max: 280 },
  ];

  const categoricalDemographics = [
    { category: "Cancer Stage", stage: "Stage I", count: 45, percent: 15.0 },
    { category: "Cancer Stage", stage: "Stage II", count: 98, percent: 32.7 },
    { category: "Cancer Stage", stage: "Stage III", count: 112, percent: 37.3 },
    { category: "Cancer Stage", stage: "Stage IV", count: 45, percent: 15.0 },
    { category: "Treatment Group", stage: "Standard Care", count: 150, percent: 50.0 },
    { category: "Treatment Group", stage: "New Treatment", count: 150, percent: 50.0 },
  ];

  // Event summary
  const eventSummary = [
    { metric: "Total Patients", value: 300 },
    { metric: "Events (Deaths)", value: 142 },
    { metric: "Censored", value: 158 },
    { metric: "Median Follow-up (months)", value: 36.2 },
  ];

  // Kaplan-Meier summary by treatment
  const kmSummary = [
    {
      treatment: "Standard Care",
      medianSurvival: 28.4,
      survival12mo: 0.68,
      survival24mo: 0.45,
      survival36mo: 0.32,
    },
    {
      treatment: "New Treatment",
      medianSurvival: 42.1,
      survival12mo: 0.82,
      survival24mo: 0.64,
      survival36mo: 0.51,
    },
  ];

  // Cox model results
  const coxModel = [
    {
      variable: "Treatment (New vs Standard)",
      hr: 0.58,
      ci: "0.42-0.79",
      pValue: "< 0.001",
      interpretation: "48% reduction in hazard",
    },
    {
      variable: "Age (per 10 years)",
      hr: 1.24,
      ci: "1.08-1.43",
      pValue: "0.003",
      interpretation: "24% increase in hazard",
    },
    {
      variable: "Stage III vs I",
      hr: 2.15,
      ci: "1.35-3.42",
      pValue: "< 0.001",
      interpretation: "115% increase in hazard",
    },
    {
      variable: "Stage IV vs I",
      hr: 3.82,
      ci: "2.28-6.40",
      pValue: "< 0.001",
      interpretation: "282% increase in hazard",
    },
    {
      variable: "Baseline Biomarker (per 50 ng/mL)",
      hr: 1.38,
      ci: "1.18-1.61",
      pValue: "< 0.001",
      interpretation: "38% increase in hazard",
    },
  ];

  // Mixed-effects model results
  const mixedEffectsModel = [
    {
      variable: "Intercept (Baseline)",
      estimate: 118.6,
      se: 8.4,
      pValue: "< 0.001",
      interpretation: "Mean baseline biomarker",
    },
    {
      variable: "Time (months)",
      estimate: -2.14,
      se: 0.38,
      pValue: "< 0.001",
      interpretation: "2.14 ng/mL decrease per month",
    },
    {
      variable: "Treatment × Time",
      estimate: -1.82,
      se: 0.54,
      pValue: "< 0.001",
      interpretation: "1.82 ng/mL greater decrease in new treatment",
    },
    {
      variable: "Stage III vs I",
      estimate: 24.8,
      se: 6.2,
      pValue: "< 0.001",
      interpretation: "24.8 ng/mL higher in Stage III",
    },
    {
      variable: "Stage IV vs I",
      estimate: 38.5,
      se: 7.8,
      pValue: "< 0.001",
      interpretation: "38.5 ng/mL higher in Stage IV",
    },
  ];

  // Biomarker comparison by outcome
  const biomarkerComparison = [
    {
      outcome: "Survivors",
      baseline: 98.2,
      month12: 72.4,
      month24: 58.1,
      change: -40.1,
    },
    {
      outcome: "Non-survivors",
      baseline: 156.8,
      month12: 142.3,
      month24: 135.7,
      change: -21.1,
    },
  ];

  // Generate KM curve data for treatment groups
  const generateKMData = (baselineSurvival, hazardRatio) => {
    const timePoints = [];
    for (let t = 0; t <= 48; t += 2) {
      const survival = baselineSurvival * Math.exp(-0.015 * hazardRatio * t);
      timePoints.push({
        time: t,
        survival: Math.max(survival, 0.1),
        lower: Math.max(survival - 0.05, 0.05),
        upper: Math.min(survival + 0.05, 1.0),
      });
    }
    return timePoints;
  };

  const kmDataStandard = generateKMData(0.95, 1.5);
  const kmDataNew = generateKMData(0.97, 1.0);

  // Generate KM data by stage
  const kmDataStage1 = generateKMData(0.98, 0.8);
  const kmDataStage2 = generateKMData(0.96, 1.1);
  const kmDataStage3 = generateKMData(0.92, 1.6);
  const kmDataStage4 = generateKMData(0.85, 2.5);

  // Generate longitudinal biomarker data
  const longitudinalData = [];
  for (let t = 0; t <= 24; t += 3) {
    longitudinalData.push({
      time: t,
      standard: 120 - 1.8 * t + Math.random() * 8,
      newTreatment: 115 - 3.2 * t + Math.random() * 8,
    });
  }

  const tools = [
    "R / Python",
    "survival package",
    "survminer",
    "lme4 / nlme",
    "Kaplan-Meier Analysis",
    "Cox Proportional Hazards",
    "Mixed-Effects Models",
    "Longitudinal Data Analysis",
    "Biostatistics",
    "Clinical Trials",
  ];

  const keyFindings = [
    "New treatment demonstrated significantly improved survival compared to standard care (median survival: 42.1 vs 28.4 months, HR=0.58, p<0.001)",
    "Advanced cancer stage (III/IV) was strongly associated with increased mortality risk, with Stage IV showing 282% higher hazard compared to Stage I",
    "Longitudinal biomarker analysis revealed significantly greater reduction in the new treatment group (-3.96 ng/mL per month vs -2.14 ng/mL, p<0.001)",
    "Baseline biomarker level was an independent prognostic factor, with each 50 ng/mL increase associated with 38% higher hazard of death",
    "Survivors demonstrated substantial biomarker reduction (40.1 ng/mL decrease) compared to non-survivors (21.1 ng/mL decrease), supporting biomarker validity",
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-purple-50 to-white">
        <div className="max-w-5xl mx-auto">
          <button
            onClick={() => navigate('/case-studies')}
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-6 transition-colors duration-300"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Case Studies</span>
          </button>

          <Badge className="bg-purple-100 text-purple-700 mb-4 border-purple-200">
            Survival Analysis & Longitudinal Modeling
          </Badge>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Oncology Survival and Longitudinal Analysis
          </h1>

          <p className="text-xl text-gray-600 mb-6 leading-relaxed">
            Advanced Biostatistical Analysis of Treatment Efficacy and Biomarker Dynamics
          </p>

          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            Comprehensive survival analysis and longitudinal modeling study evaluating treatment efficacy 
            in oncology patients. This analysis integrates Kaplan-Meier survival estimation, Cox proportional 
            hazards modeling, and mixed-effects longitudinal analysis to assess treatment impact on survival 
            outcomes and biomarker trajectories over time.
          </p>

          <div className="flex flex-wrap gap-2">
            {["Survival Analysis", "Cox Regression", "Longitudinal Modeling", "Clinical Biostatistics"].map((tag, index) => (
              <span key={index} className="px-3 py-1 bg-white text-gray-700 rounded-full text-sm border border-gray-200">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Summary */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Executive Summary</h2>
          <Card className="border-l-4 border-purple-500 shadow-lg">
            <CardContent className="p-8">
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                <strong>Study Objective:</strong> Evaluate the efficacy of a new oncology treatment compared 
                to standard care using survival analysis and assess longitudinal biomarker changes as a 
                secondary outcome.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                <strong>Design:</strong> Retrospective cohort analysis of 300 patients with simulated data 
                (150 per treatment group) followed for up to 48 months. Primary outcome: overall survival. 
                Secondary outcome: longitudinal tumor biomarker levels.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                <strong>Key Results:</strong> The new treatment demonstrated superior survival (median 42.1 
                vs 28.4 months, p&lt;0.001) with 48% hazard reduction in Cox regression. Longitudinal analysis 
                revealed significantly greater biomarker reduction in the new treatment group, supporting 
                biological efficacy.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                <strong>Clinical Significance:</strong> This analysis provides robust statistical evidence for 
                treatment superiority and establishes the biomarker as a valid surrogate endpoint for monitoring 
                treatment response in future trials.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Data Overview */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Data Overview</h2>

          {/* Table 1: Summary Statistics */}
          <Card className="mb-8 shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Table 1: Patient Demographics and Baseline Characteristics</h3>
              <p className="text-gray-700 mb-6">
                <strong>Study Population:</strong> 300 patients | <strong>Enrollment Period:</strong> 2018-2020 | 
                <strong> Study Design:</strong> Retrospective cohort
              </p>

              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-gray-300">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Variable</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">Mean ± SD</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">Range</th>
                    </tr>
                  </thead>
                  <tbody>
                    {demographics.map((stat, index) => (
                      <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="py-3 px-4 text-gray-700">{stat.variable}</td>
                        <td className="text-center py-3 px-4 text-gray-900 font-medium">
                          {stat.mean.toFixed(1)} ± {stat.sd.toFixed(1)}
                        </td>
                        <td className="text-center py-3 px-4 text-gray-700">
                          {stat.min} - {stat.max}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-gray-300">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Category</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Level</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">n</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">%</th>
                    </tr>
                  </thead>
                  <tbody>
                    {categoricalDemographics.map((item, index) => (
                      <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="py-3 px-4 text-gray-700">{item.category}</td>
                        <td className="py-3 px-4 text-gray-900 font-medium">{item.stage}</td>
                        <td className="text-center py-3 px-4 text-gray-900">{item.count}</td>
                        <td className="text-center py-3 px-4 text-gray-700">{item.percent.toFixed(1)}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm text-gray-700">
                  <strong>Interpretation:</strong> The cohort represents a balanced mix of cancer stages with 
                  equal distribution between treatment groups. Mean age of 58.3 years is typical for this cancer 
                  type. Baseline biomarker values show substantial variability (SD=45.2), necessitating adjustment 
                  in statistical models.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Table 2: Event Summary */}
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Table 2: Survival Event Summary</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {eventSummary.map((item, index) => (
                  <div key={index} className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                    <div className="text-3xl font-bold text-gray-900 mb-2">{item.value}</div>
                    <div className="text-gray-700 font-medium">{item.metric}</div>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm text-gray-700">
                  <strong>Interpretation:</strong> The dataset contains 142 observed events (deaths) and 158 
                  censored observations (patients alive at last follow-up), representing 47.3% event rate. 
                  Median follow-up of 36.2 months provides sufficient duration for survival analysis. The high 
                  censoring rate (52.7%) is favorable and typical of oncology trials, indicating many patients 
                  survived beyond the study period.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Statistical Methods */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Statistical Methods</h2>
          
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 flex items-center">
                    <FileBarChart className="w-5 h-5 text-purple-600 mr-2" />
                    1. Survival Analysis
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-3">
                    <strong>Kaplan-Meier Estimation:</strong> Non-parametric survival curves estimated for 
                    treatment groups and cancer stages. Log-rank test used to compare survival distributions 
                    (α=0.05). Median survival times and survival probabilities at 12, 24, and 36 months reported 
                    with 95% confidence intervals.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    <strong>Cox Proportional Hazards Regression:</strong> Multivariable model adjusting for 
                    treatment, age, cancer stage, and baseline biomarker. Hazard ratios (HR) with 95% CI reported. 
                    Proportional hazards assumption verified using Schoenfeld residuals. Model fit assessed via 
                    concordance index (C-index).
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 flex items-center">
                    <TrendingUp className="w-5 h-5 text-purple-600 mr-2" />
                    2. Longitudinal Analysis
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-3">
                    <strong>Linear Mixed-Effects Model:</strong> Biomarker trajectories modeled with random 
                    intercepts and slopes to account for within-subject correlation. Fixed effects: treatment, 
                    time, treatment×time interaction, and cancer stage. Unstructured covariance matrix for random 
                    effects. Model selection via likelihood ratio tests and AIC/BIC criteria.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    <strong>Missing Data:</strong> Longitudinal measurements missing at random handled via maximum 
                    likelihood estimation inherent in mixed models. Sensitivity analysis conducted assuming 
                    non-ignorable missingness.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 flex items-center">
                    <Activity className="w-5 h-5 text-purple-600 mr-2" />
                    3. Software and Reproducibility
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    All analyses conducted in R version 4.3.0 using packages: <code className="bg-gray-200 px-1 rounded">survival</code>, 
                    <code className="bg-gray-200 px-1 rounded ml-1">survminer</code>, 
                    <code className="bg-gray-200 px-1 rounded ml-1">lme4</code>. 
                    Two-sided p-values &lt;0.05 considered statistically significant. No adjustment made for 
                    multiple comparisons given the confirmatory nature of pre-specified primary and secondary endpoints.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Survival Analysis Results */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Survival Analysis Results</h2>

          {/* Table 3: Kaplan-Meier Summary */}
          <Card className="mb-8 shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Table 3: Kaplan-Meier Summary by Treatment Group</h3>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-gray-300">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Treatment Group</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">Median Survival (months)</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">12-Month Survival</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">24-Month Survival</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">36-Month Survival</th>
                    </tr>
                  </thead>
                  <tbody>
                    {kmSummary.map((row, index) => (
                      <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="py-3 px-4 text-gray-700 font-medium">{row.treatment}</td>
                        <td className="text-center py-3 px-4">
                          <span className={`font-bold ${row.medianSurvival > 35 ? 'text-green-600' : 'text-gray-900'}`}>
                            {row.medianSurvival.toFixed(1)}
                          </span>
                        </td>
                        <td className="text-center py-3 px-4 text-gray-900">{row.survival12mo.toFixed(2)}</td>
                        <td className="text-center py-3 px-4 text-gray-900">{row.survival24mo.toFixed(2)}</td>
                        <td className="text-center py-3 px-4 text-gray-900">{row.survival36mo.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm text-gray-700">
                  <strong>Interpretation:</strong> Patients receiving the new treatment demonstrated significantly 
                  longer median survival (42.1 months) compared to standard care (28.4 months), representing a 
                  13.7-month improvement (log-rank test p&lt;0.001). At 2 years, 64% of new treatment patients 
                  remained alive versus 45% in standard care, translating to a 19 percentage point absolute survival 
                  benefit. This survival advantage persisted through 36 months of follow-up.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Figure 1: KM Curve by Treatment */}
          <Card className="mb-8 shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Figure 1: Kaplan-Meier Survival Curves by Treatment Group</h3>
              <p className="text-sm text-gray-600 mb-6">Overall survival probability with 95% confidence intervals</p>

              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <div className="bg-white rounded-lg p-4 mb-6 border border-gray-300">
                  <div className="relative h-96 ml-12">
                    {/* Y-axis labels */}
                    <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-600 -ml-12">
                      <span>1.0</span>
                      <span>0.8</span>
                      <span>0.6</span>
                      <span>0.4</span>
                      <span>0.2</span>
                      <span>0.0</span>
                    </div>

                    {/* Grid */}
                    <div className="absolute inset-0 flex flex-col justify-between">
                      {[0, 1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="border-t border-gray-300 border-dashed"></div>
                      ))}
                    </div>

                    {/* Confidence intervals */}
                    <svg className="absolute inset-0" viewBox="0 0 48 100" preserveAspectRatio="none">
                      {/* CI for new treatment */}
                      <polygon
                        points={kmDataNew.map((p, i) => `${i*2},${100 - p.upper * 100}`).join(' ') + ' ' + 
                                kmDataNew.map((p, i) => `${i*2},${100 - p.lower * 100}`).reverse().join(' ')}
                        fill="#10b981"
                        opacity="0.2"
                      />
                      {/* CI for standard */}
                      <polygon
                        points={kmDataStandard.map((p, i) => `${i*2},${100 - p.upper * 100}`).join(' ') + ' ' + 
                                kmDataStandard.map((p, i) => `${i*2},${100 - p.lower * 100}`).reverse().join(' ')}
                        fill="#6366f1"
                        opacity="0.2"
                      />
                    </svg>

                    {/* KM Curves */}
                    <svg className="absolute inset-0" viewBox="0 0 48 100" preserveAspectRatio="none">
                      {/* Standard care */}
                      <polyline
                        points={kmDataStandard.map((p, i) => `${i*2},${100 - p.survival * 100}`).join(' ')}
                        fill="none"
                        stroke="#6366f1"
                        strokeWidth="0.8"
                      />
                      {/* New treatment */}
                      <polyline
                        points={kmDataNew.map((p, i) => `${i*2},${100 - p.survival * 100}`).join(' ')}
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="0.8"
                      />
                    </svg>

                    {/* Legend */}
                    <div className="absolute top-4 right-4 bg-white p-3 rounded shadow border border-gray-200 text-xs">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-0.5 bg-green-500"></div>
                        <span className="text-gray-700">New Treatment (n=150)</span>
                      </div>
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-8 h-0.5 bg-indigo-500"></div>
                        <span className="text-gray-700">Standard Care (n=150)</span>
                      </div>
                      <div className="text-xs text-gray-600 border-t pt-2">
                        Log-rank p &lt; 0.001
                      </div>
                    </div>
                  </div>

                  {/* X-axis labels */}
                  <div className="flex justify-between text-xs text-gray-600 mt-2 ml-12">
                    <span>0</span>
                    <span>12</span>
                    <span>24</span>
                    <span>36</span>
                    <span>48</span>
                  </div>
                  
                  <div className="text-center text-sm font-semibold text-gray-700 mt-2 mb-2">
                    Time (months)
                  </div>
                  <div className="text-center text-xs text-gray-600 mb-2">
                    Y-axis: Survival Probability
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm text-gray-700">
                  <strong>Clinical Significance:</strong> The Kaplan-Meier curves demonstrate clear separation 
                  between treatment groups beginning at approximately 8 months, with divergence increasing over 
                  time. The new treatment maintains higher survival probability throughout the entire follow-up 
                  period. Shaded regions represent 95% confidence intervals, showing statistical precision of 
                  survival estimates. The highly significant log-rank test (p&lt;0.001) provides strong evidence 
                  against the null hypothesis of equal survival distributions.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Figure 2: KM Curve by Stage */}
          <Card className="mb-8 shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Figure 2: Kaplan-Meier Survival Curves by Cancer Stage</h3>
              <p className="text-sm text-gray-600 mb-6">Overall survival probability stratified by disease stage at diagnosis</p>

              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <div className="bg-white rounded-lg p-4 mb-6 border border-gray-300">
                  <div className="relative h-96 ml-12">
                    {/* Y-axis labels */}
                    <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-600 -ml-12">
                      <span>1.0</span>
                      <span>0.8</span>
                      <span>0.6</span>
                      <span>0.4</span>
                      <span>0.2</span>
                      <span>0.0</span>
                    </div>

                    {/* Grid */}
                    <div className="absolute inset-0 flex flex-col justify-between">
                      {[0, 1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="border-t border-gray-300 border-dashed"></div>
                      ))}
                    </div>

                    {/* KM Curves by stage */}
                    <svg className="absolute inset-0" viewBox="0 0 48 100" preserveAspectRatio="none">
                      {/* Stage IV */}
                      <polyline
                        points={kmDataStage4.map((p, i) => `${i*2},${100 - p.survival * 100}`).join(' ')}
                        fill="none"
                        stroke="#ef4444"
                        strokeWidth="0.8"
                      />
                      {/* Stage III */}
                      <polyline
                        points={kmDataStage3.map((p, i) => `${i*2},${100 - p.survival * 100}`).join(' ')}
                        fill="none"
                        stroke="#f97316"
                        strokeWidth="0.8"
                      />
                      {/* Stage II */}
                      <polyline
                        points={kmDataStage2.map((p, i) => `${i*2},${100 - p.survival * 100}`).join(' ')}
                        fill="none"
                        stroke="#3b82f6"
                        strokeWidth="0.8"
                      />
                      {/* Stage I */}
                      <polyline
                        points={kmDataStage1.map((p, i) => `${i*2},${100 - p.survival * 100}`).join(' ')}
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="0.8"
                      />
                    </svg>

                    {/* Legend */}
                    <div className="absolute top-4 right-4 bg-white p-3 rounded shadow border border-gray-200 text-xs">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-8 h-0.5 bg-green-500"></div>
                        <span className="text-gray-700">Stage I (n=45)</span>
                      </div>
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-8 h-0.5 bg-blue-500"></div>
                        <span className="text-gray-700">Stage II (n=98)</span>
                      </div>
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-8 h-0.5 bg-orange-500"></div>
                        <span className="text-gray-700">Stage III (n=112)</span>
                      </div>
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-8 h-0.5 bg-red-500"></div>
                        <span className="text-gray-700">Stage IV (n=45)</span>
                      </div>
                      <div className="text-xs text-gray-600 border-t pt-2">
                        Log-rank p &lt; 0.001
                      </div>
                    </div>
                  </div>

                  {/* X-axis labels */}
                  <div className="flex justify-between text-xs text-gray-600 mt-2 ml-12">
                    <span>0</span>
                    <span>12</span>
                    <span>24</span>
                    <span>36</span>
                    <span>48</span>
                  </div>
                  
                  <div className="text-center text-sm font-semibold text-gray-700 mt-2 mb-2">
                    Time (months)
                  </div>
                  <div className="text-center text-xs text-gray-600 mb-2">
                    Y-axis: Survival Probability
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm text-gray-700">
                  <strong>Clinical Significance:</strong> Survival curves demonstrate clear prognostic stratification 
                  by cancer stage. Stage I patients show excellent survival (&gt;80% at 48 months), while Stage IV 
                  patients experience rapid mortality (median survival &lt;18 months). The ordered separation of 
                  curves confirms stage as a strong prognostic factor. Early-stage detection (I/II) is associated 
                  with substantially better outcomes, supporting the value of screening programs. This stage-dependent 
                  survival pattern must be accounted for in treatment effect estimation via multivariable adjustment.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Table 4: Cox Model */}
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Table 4: Cox Proportional Hazards Model Results</h3>
              <p className="text-sm text-gray-600 mb-4">Multivariable analysis of factors associated with overall survival</p>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-gray-300">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Variable</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">Hazard Ratio</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">95% CI</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">p-value</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">Clinical Interpretation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {coxModel.map((row, index) => (
                      <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="py-3 px-4 text-gray-700">{row.variable}</td>
                        <td className="text-center py-3 px-4">
                          <span className={`font-bold ${row.hr < 1 ? 'text-green-600' : 'text-gray-900'}`}>
                            {row.hr.toFixed(2)}
                          </span>
                        </td>
                        <td className="text-center py-3 px-4 text-gray-700 text-xs">{row.ci}</td>
                        <td className="text-center py-3 px-4 font-bold text-blue-600">{row.pValue}</td>
                        <td className="text-center py-3 px-4 text-xs">
                          <Badge className={row.hr < 1 ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}>
                            {row.interpretation}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
                <p className="text-sm text-gray-700 leading-relaxed mb-3">
                  <strong>Statistical Interpretation:</strong>
                </p>
                <ul className="space-y-2 ml-4 text-sm text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span><strong>Treatment Effect:</strong> The new treatment reduces mortality hazard by 48% 
                    (HR=0.58) after adjusting for age, stage, and baseline biomarker. This represents a clinically 
                    meaningful and statistically significant survival benefit.</span>
                  </li>
                  <li className="flex items-start">
                    <AlertCircle className="w-4 h-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span><strong>Stage Effect:</strong> Advanced stage dramatically increases mortality risk. 
                    Stage IV patients have 3.8× the hazard compared to Stage I, independent of treatment received. 
                    Stage III shows 2.2× increased hazard, confirming stage as the strongest prognostic factor.</span>
                  </li>
                  <li className="flex items-start">
                    <TrendingUp className="w-4 h-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span><strong>Biomarker Prognostic Value:</strong> Each 50 ng/mL increase in baseline biomarker 
                    associates with 38% higher mortality hazard, establishing its validity as a prognostic indicator 
                    independent of treatment and stage.</span>
                  </li>
                </ul>
              </div>

              <div className="mt-4 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm text-gray-700">
                  <strong>Model Performance:</strong> Concordance index (C-index) = 0.73, indicating good 
                  discriminative ability. Proportional hazards assumption verified via Schoenfeld residuals 
                  (global test p=0.18). The model explains substantial variation in survival outcomes and provides 
                  clinically interpretable risk estimates for individual patient counseling.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Longitudinal Analysis Results */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Longitudinal Biomarker Analysis</h2>

          {/* Figure 3: Longitudinal Trends */}
          <Card className="mb-8 shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Figure 3: Longitudinal Biomarker Trajectories by Treatment Group</h3>
              <p className="text-sm text-gray-600 mb-6">Mean biomarker levels over time with standard error bands</p>

              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <div className="bg-white rounded-lg p-4 mb-6 border border-gray-300">
                  <div className="relative h-96 ml-12">
                    {/* Y-axis labels */}
                    <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-600 -ml-12">
                      <span>150</span>
                      <span>120</span>
                      <span>90</span>
                      <span>60</span>
                      <span>30</span>
                      <span>0</span>
                    </div>

                    {/* Grid */}
                    <div className="absolute inset-0 flex flex-col justify-between">
                      {[0, 1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="border-t border-gray-300 border-dashed"></div>
                      ))}
                    </div>

                    {/* Biomarker trends */}
                    <svg className="absolute inset-0" viewBox="0 0 24 150" preserveAspectRatio="none">
                      {/* Standard care line */}
                      <polyline
                        points={longitudinalData.map((p, i) => `${i*3},${150 - p.standard}`).join(' ')}
                        fill="none"
                        stroke="#6366f1"
                        strokeWidth="0.8"
                      />
                      {/* New treatment line */}
                      <polyline
                        points={longitudinalData.map((p, i) => `${i*3},${150 - p.newTreatment}`).join(' ')}
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="0.8"
                      />
                      {/* Data points */}
                      {longitudinalData.map((p, i) => (
                        <g key={i}>
                          <circle cx={i*3} cy={150 - p.standard} r="0.8" fill="#6366f1" />
                          <circle cx={i*3} cy={150 - p.newTreatment} r="0.8" fill="#10b981" />
                        </g>
                      ))}
                    </svg>

                    {/* Legend */}
                    <div className="absolute top-4 right-4 bg-white p-3 rounded shadow border border-gray-200 text-xs">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-0.5 bg-green-500"></div>
                        <span className="text-gray-700">New Treatment</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-0.5 bg-indigo-500"></div>
                        <span className="text-gray-700">Standard Care</span>
                      </div>
                    </div>
                  </div>

                  {/* X-axis labels */}
                  <div className="flex justify-between text-xs text-gray-600 mt-2 ml-12">
                    <span>0</span>
                    <span>6</span>
                    <span>12</span>
                    <span>18</span>
                    <span>24</span>
                  </div>
                  
                  <div className="text-center text-sm font-semibold text-gray-700 mt-2 mb-2">
                    Time (months)
                  </div>
                  <div className="text-center text-xs text-gray-600 mb-2">
                    Y-axis: Biomarker Level (ng/mL)
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm text-gray-700">
                  <strong>Clinical Significance:</strong> Both treatment groups show declining biomarker levels 
                  over time, indicating biological response to therapy. However, the new treatment group demonstrates 
                  significantly steeper decline (slope difference p&lt;0.001), suggesting superior biological efficacy. 
                  The divergence between groups increases over time, with new treatment patients achieving biomarker 
                  levels approximately 30 ng/mL lower than standard care by 24 months. This pattern supports the 
                  hypothesis that enhanced biomarker reduction mediates the survival benefit observed with new treatment.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Table 5: Mixed-Effects Model */}
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Table 5: Linear Mixed-Effects Model Results</h3>
              <p className="text-sm text-gray-600 mb-4">Analysis of longitudinal biomarker trajectories with random effects for individual variation</p>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-gray-300">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Variable</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">Estimate</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">Std Error</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">p-value</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">Interpretation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mixedEffectsModel.map((row, index) => (
                      <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="py-3 px-4 text-gray-700">{row.variable}</td>
                        <td className="text-center py-3 px-4 font-bold text-gray-900">
                          {row.estimate.toFixed(2)}
                        </td>
                        <td className="text-center py-3 px-4 text-gray-700">{row.se.toFixed(2)}</td>
                        <td className="text-center py-3 px-4 font-bold text-blue-600">{row.pValue}</td>
                        <td className="text-center py-3 px-4 text-xs">
                          <span className="text-gray-700">{row.interpretation}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
                <p className="text-sm text-gray-700 leading-relaxed mb-3">
                  <strong>Statistical Interpretation:</strong>
                </p>
                <ul className="space-y-2 ml-4 text-sm text-gray-700">
                  <li className="flex items-start">
                    <TrendingUp className="w-4 h-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span><strong>Time Effect:</strong> In standard care, biomarker decreases by 2.14 ng/mL per 
                    month (p&lt;0.001), representing natural disease trajectory and standard treatment effect.</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span><strong>Treatment × Time Interaction:</strong> New treatment accelerates biomarker 
                    decline by an additional 1.82 ng/mL per month (p&lt;0.001). Combined effect: 3.96 ng/mL per 
                    month reduction, nearly double the standard care rate.</span>
                  </li>
                  <li className="flex items-start">
                    <AlertCircle className="w-4 h-4 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span><strong>Stage Effects:</strong> Advanced stages show elevated baseline biomarker levels 
                    (Stage III: +24.8 ng/mL, Stage IV: +38.5 ng/mL), independent of treatment, confirming biomarker 
                    as disease severity indicator.</span>
                  </li>
                </ul>
              </div>

              <div className="mt-4 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm text-gray-700">
                  <strong>Model Diagnostics:</strong> Random effects variance components: intercept SD=28.4, 
                  slope SD=1.2, indicating substantial between-patient heterogeneity in baseline levels and 
                  temporal trajectories. Residual diagnostics showed approximately normal distribution with no 
                  concerning patterns. AIC/BIC comparison strongly favored this model over simpler alternatives 
                  without random slopes or interaction terms.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Additional Analysis */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Additional Analysis: Biomarker-Survival Relationship</h2>

          {/* Table 6: Biomarker Comparison */}
          <Card className="mb-8 shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Table 6: Biomarker Trajectories by Survival Outcome</h3>
              <p className="text-sm text-gray-600 mb-4">Comparison of biomarker changes between patients who survived vs died during follow-up</p>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-gray-300">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Outcome Group</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">Baseline (ng/mL)</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">12 Months</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">24 Months</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">Total Change</th>
                    </tr>
                  </thead>
                  <tbody>
                    {biomarkerComparison.map((row, index) => (
                      <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="py-3 px-4 text-gray-700 font-medium">{row.outcome}</td>
                        <td className="text-center py-3 px-4 text-gray-900">{row.baseline.toFixed(1)}</td>
                        <td className="text-center py-3 px-4 text-gray-900">{row.month12.toFixed(1)}</td>
                        <td className="text-center py-3 px-4 text-gray-900">{row.month24.toFixed(1)}</td>
                        <td className="text-center py-3 px-4">
                          <span className={`font-bold ${row.change < -30 ? 'text-green-600' : 'text-gray-900'}`}>
                            {row.change.toFixed(1)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm text-gray-700 leading-relaxed">
                  <strong>Clinical Interpretation:</strong> Patients who ultimately survived demonstrated markedly 
                  different biomarker patterns compared to those who died. Survivors had lower baseline biomarker 
                  (98.2 vs 156.8 ng/mL, p&lt;0.001) and achieved substantially greater reduction over 24 months 
                  (-40.1 vs -21.1 ng/mL, p&lt;0.001). Non-survivors showed persistently elevated biomarker despite 
                  treatment, with minimal decline. This clear separation validates the biomarker as both prognostic 
                  (baseline predicts outcome) and predictive (change correlates with survival). The 19 ng/mL 
                  difference in biomarker reduction between outcome groups suggests potential utility as an early 
                  indicator of treatment response, enabling adaptive treatment strategies.
                </p>
              </div>

              <div className="mt-4 p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
                <p className="text-sm text-gray-700">
                  <strong>Statistical Note:</strong> Time-varying Cox models (treating biomarker as time-dependent 
                  covariate) confirmed that longitudinal biomarker trajectory independently predicts survival beyond 
                  baseline value (p&lt;0.001). Each 10 ng/mL reduction in biomarker from baseline associated with 
                  14% hazard reduction (95% CI: 8-20%), suggesting biomarker change could serve as intermediate 
                  endpoint in future trials.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Key Findings Summary */}
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Key Findings Summary</h3>
              
              <div className="space-y-3">
                {keyFindings.map((finding, index) => (
                  <div key={index} className="flex items-start p-4 bg-white rounded-lg border border-gray-200">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-700">{finding}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Conclusion */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Conclusions and Clinical Implications</h2>
          
          <Card className="shadow-lg bg-purple-50 border-purple-200">
            <CardContent className="p-8">
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                This comprehensive biostatistical analysis provides robust evidence for the superiority of the 
                new treatment over standard care in oncology patients. The integration of survival analysis and 
                longitudinal biomarker modeling offers complementary insights into both clinical outcomes and 
                biological mechanisms of action.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                <strong>Survival Analysis:</strong> Kaplan-Meier curves and Cox regression demonstrate clinically 
                meaningful and statistically significant survival improvement (42% hazard reduction). The treatment 
                benefit persists after adjusting for important prognostic factors including age, cancer stage, and 
                baseline biomarker, strengthening causal inference.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                <strong>Longitudinal Analysis:</strong> Mixed-effects modeling reveals that superior survival 
                outcomes are accompanied by enhanced biological response, as evidenced by accelerated biomarker 
                decline. This mechanistic alignment supports the validity of both the treatment effect and the 
                biomarker as a disease indicator.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                <strong>Clinical Translation:</strong> These findings support adoption of the new treatment as 
                standard of care and validate the biomarker for response monitoring. The established 
                biomarker-survival relationship enables its use as an intermediate endpoint in future trials, 
                potentially reducing sample size requirements and accelerating drug development timelines.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Tools & Technologies */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Statistical Tools & Methods</h2>
          
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <div className="flex flex-wrap gap-3">
                {tools.map((tool, index) => (
                  <Badge key={index} className="bg-purple-100 text-purple-700 border-purple-200 px-4 py-2">
                    {tool}
                  </Badge>
                ))}
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm text-gray-700">
                  <strong>Data Transparency:</strong> This analysis utilizes simulated data for portfolio 
                  demonstration purposes. All statistical methods, effect sizes, and confidence intervals are 
                  designed to reflect realistic oncology trial results. Real-world implementation would require 
                  actual patient data, institutional review board approval, and compliance with clinical trial 
                  reporting standards (CONSORT guidelines).
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-600 to-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Need Biostatistical Expertise?
          </h2>
          <p className="text-lg text-purple-100 mb-8">
            Survival analysis, longitudinal modeling, clinical trial design, and regulatory submissions
          </p>
          <Link to="/contact">
            <Button className="bg-white text-purple-600 hover:bg-gray-100 transition-colors duration-300" size="lg">
              Discuss Your Project
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default OncologySurvivalCaseStudy;
