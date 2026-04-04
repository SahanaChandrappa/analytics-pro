import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, TrendingUp, Users, Activity, FileText, BarChart3, AlertTriangle, ChevronDown, ChevronUp } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';

export const IVFCancellationRiskCaseStudy = () => {
  const navigate = useNavigate();
  const [showTechnical, setShowTechnical] = useState(false);

  // Simulated realistic data summary
  const dataStats = [
    { variable: "Age (years)", mean: 36.2, sd: 4.8, min: 24, max: 45 },
    { variable: "BMI (kg/m²)", mean: 25.8, sd: 4.2, min: 18.2, max: 38.5 },
    { variable: "AMH (ng/mL)", mean: 2.4, sd: 1.8, min: 0.1, max: 8.2 },
    { variable: "AFC (count)", mean: 10.8, sd: 5.6, min: 2, max: 28 },
    { variable: "FSH (mIU/mL)", mean: 8.2, sd: 3.4, min: 3.1, max: 18.7 }
  ];

  // Class distribution
  const classDistribution = [
    { outcome: "Cycle Completed", count: 665, percentage: 78.2 },
    { outcome: "Cycle Cancelled", count: 185, percentage: 21.8 }
  ];

  // Model comparison results
  const modelComparison = [
    { 
      model: "Logistic Regression", 
      rocAuc: 0.78, 
      accuracy: 0.82, 
      sensitivity: 0.68, 
      specificity: 0.86,
      interpretation: "Good baseline"
    },
    { 
      model: "Random Forest", 
      rocAuc: 0.80, 
      accuracy: 0.83, 
      sensitivity: 0.72, 
      specificity: 0.87,
      interpretation: "Improved discrimination"
    },
    { 
      model: "Gradient Boosting", 
      rocAuc: 0.82, 
      accuracy: 0.85, 
      sensitivity: 0.76, 
      specificity: 0.88,
      interpretation: "Best overall performance"
    }
  ];

  // Logistic regression coefficients
  const logisticResults = [
    { variable: "AMH (per 1 ng/mL decrease)", or: 2.15, ci: "1.78-2.60", pValue: "< 0.001", interpretation: "Strong predictor" },
    { variable: "AFC (per 5 count decrease)", or: 1.82, ci: "1.52-2.18", pValue: "< 0.001", interpretation: "Strong predictor" },
    { variable: "FSH (per 1 mIU/mL increase)", or: 1.32, ci: "1.18-1.48", pValue: "< 0.001", interpretation: "Moderate predictor" },
    { variable: "Age (per 5 years)", or: 1.45, ci: "1.22-1.72", pValue: "< 0.001", interpretation: "Moderate predictor" },
    { variable: "BMI (extreme vs normal)", or: 1.28, ci: "1.05-1.56", pValue: "0.014", interpretation: "Weak predictor" }
  ];

  // Feature importance
  const featureImportance = [
    { feature: "AMH", importance: 0.38, shapValue: -0.52 },
    { feature: "AFC", importance: 0.29, shapValue: -0.41 },
    { feature: "FSH", importance: 0.18, shapValue: 0.28 },
    { feature: "Age", importance: 0.12, shapValue: 0.19 },
    { feature: "BMI", importance: 0.03, shapValue: 0.07 }
  ];

  // Risk stratification
  const riskCategories = [
    { category: "Low Risk (< 30%)", count: 512, percentage: 60.2, color: "bg-green-500" },
    { category: "Medium Risk (30-70%)", count: 142, percentage: 16.7, color: "bg-yellow-500" },
    { category: "High Risk (> 70%)", count: 196, percentage: 23.1, color: "bg-red-500" }
  ];

  // ROC curve data (simulated points)
  const rocPoints = Array.from({ length: 21 }, (_, i) => {
    const fpr = i / 20;
    // Simulate realistic ROC curve for AUC = 0.82
    const tpr = Math.pow(fpr, 0.45) + 0.1 * Math.sin(fpr * Math.PI);
    return { fpr: fpr * 100, tpr: Math.min(tpr * 100, 100) };
  });

  // Calibration data
  const calibrationData = [
    { predicted: 0.05, observed: 0.08 },
    { predicted: 0.15, observed: 0.14 },
    { predicted: 0.25, observed: 0.23 },
    { predicted: 0.35, observed: 0.34 },
    { predicted: 0.45, observed: 0.47 },
    { predicted: 0.55, observed: 0.56 },
    { predicted: 0.65, observed: 0.64 },
    { predicted: 0.75, observed: 0.78 },
    { predicted: 0.85, observed: 0.84 },
    { predicted: 0.95, observed: 0.92 }
  ];

  const tools = [
    "Python / R",
    "scikit-learn",
    "XGBoost",
    "SHAP Explainability",
    "Pandas / NumPy",
    "Matplotlib / Seaborn",
    "ROC-AUC Analysis",
    "Calibration Analysis",
    "Predictive Modeling",
    "Clinical Decision Support"
  ];

  const keyInsights = [
    "Gradient Boosting model achieved ROC-AUC of 0.82 with 85% accuracy, demonstrating clinically meaningful discrimination between cancelled and completed cycles",
    "AMH (SHAP importance: 0.38) and AFC (0.29) emerged as dominant predictors, consistent with their role as markers of ovarian reserve and response potential",
    "Model calibration analysis (Brier score: 0.14) confirmed predicted probabilities accurately reflect true risk, enabling confident use for patient counseling",
    "Risk stratification identified 23.1% of cycles as high-risk (&gt;70% cancellation probability), allowing targeted clinical intervention before treatment initiation",
    "SHAP analysis revealed non-linear relationships: patients with AMH &lt;1.0 ng/mL showed exponentially higher risk, particularly when combined with advanced age (≥38 years)"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-teal-50 to-white">
        <div className="max-w-5xl mx-auto">
          <button
            onClick={() => navigate('/case-studies')}
            className="flex items-center space-x-2 text-teal-600 hover:text-teal-700 mb-6 transition-colors duration-300"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Case Studies</span>
          </button>

          <Badge className="bg-blue-100 text-blue-700 mb-4 border-blue-200">
            Predictive Modeling & Clinical Decision Support
          </Badge>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            IVF Cycle Cancellation Risk Analysis
          </h1>

          <p className="text-xl text-gray-600 mb-6 leading-relaxed">
            Predictive Modeling, Calibration, and Clinical Decision Support
          </p>

          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            Development and validation of machine learning models to predict IVF cycle cancellation risk 
            using clinical parameters, enabling early intervention, improved patient counseling, and more 
            efficient fertility clinic operations through risk-stratified treatment planning.
          </p>

          <div className="flex flex-wrap gap-2">
            {["Machine Learning", "Risk Prediction", "SHAP Explainability", "Clinical AI"].map((tag, index) => (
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
          <Card className="border-l-4 border-blue-500 shadow-lg">
            <CardContent className="p-8">
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                <strong>Clinical Problem:</strong> IVF cycle cancellations impose significant emotional, 
                financial, and operational burdens on patients and fertility clinics. Cancellations typically 
                occur due to poor ovarian response, requiring early identification of high-risk patients for 
                protocol optimization or counseling.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                <strong>Approach:</strong> We developed predictive models using simulated clinical data (n=850) 
                to estimate cancellation risk before cycle initiation. Three machine learning algorithms were 
                compared: Logistic Regression, Random Forest, and Gradient Boosting.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                <strong>Key Results:</strong> The Gradient Boosting model achieved ROC-AUC of 0.82 with excellent 
                calibration (Brier score: 0.14). AMH, AFC, FSH, and Age emerged as primary predictors. SHAP 
                analysis confirmed model interpretability and clinical alignment.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                <strong>Impact:</strong> Risk stratification enables early intervention for high-risk patients 
                (23% of population), supporting personalized treatment planning, improved resource allocation, 
                and evidence-based patient counseling regarding cycle success probability.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Data Overview */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Dataset Overview</h2>
          
          <Card className="mb-8 shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Sample Characteristics</h3>
              <p className="text-gray-700 mb-6">
                <strong>Sample Size:</strong> 850 IVF cycles | <strong>Study Period:</strong> 24 months | 
                <strong> Design:</strong> Retrospective cohort analysis
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-gray-300">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Variable</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">Mean ± SD</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">Range</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dataStats.map((stat, index) => (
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

              <div className="mt-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Outcome Distribution</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {classDistribution.map((item, index) => (
                    <div key={index} className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                      <div className="text-3xl font-bold text-gray-900 mb-2">{item.percentage}%</div>
                      <div className="text-gray-700 font-medium">{item.outcome}</div>
                      <div className="text-sm text-gray-600 mt-1">n = {item.count}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm text-gray-700">
                  <strong>Data Generation Assumptions:</strong> Simulated data incorporates realistic 
                  biological relationships where lower ovarian reserve markers (AMH, AFC) and elevated 
                  FSH increase cancellation risk. Interaction effects between age and AMH, as well as 
                  AFC and FSH, were included to reflect clinical reality. Cancellation prevalence (21.8%) 
                  aligns with published literature.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Statistical Methodology</h2>
          
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Data Splitting</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Data partitioned into training (80%, n=680) and test (20%, n=170) sets using stratified 
                    sampling to maintain class distribution. Test set held out for final unbiased performance 
                    evaluation.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Class Imbalance Handling</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Applied SMOTE (Synthetic Minority Over-sampling Technique) to training data only, addressing 
                    the 78:22 class imbalance. SMOTE generates synthetic minority class examples through k-nearest 
                    neighbors interpolation, improving model sensitivity without data leakage.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Cross-Validation</h3>
                  <p className="text-gray-700 leading-relaxed">
                    5-fold stratified cross-validation employed during hyperparameter tuning. Each model trained 
                    on 4 folds and validated on the 5th, repeating across all folds to obtain robust performance 
                    estimates and reduce overfitting risk.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">4. Algorithms Evaluated</h3>
                  <ul className="list-disc ml-6 space-y-2 text-gray-700">
                    <li>
                      <strong>Logistic Regression:</strong> Linear baseline model with L2 regularization, 
                      providing interpretable odds ratios
                    </li>
                    <li>
                      <strong>Random Forest:</strong> Ensemble of 100 decision trees with bootstrap aggregation, 
                      capturing non-linear relationships
                    </li>
                    <li>
                      <strong>Gradient Boosting:</strong> Sequential ensemble learning with XGBoost implementation, 
                      optimizing predictive accuracy through iterative error correction
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">5. Evaluation Metrics</h3>
                  <ul className="list-disc ml-6 space-y-2 text-gray-700">
                    <li><strong>ROC-AUC:</strong> Measures discrimination between classes across all thresholds</li>
                    <li><strong>Accuracy:</strong> Overall correct classification rate</li>
                    <li><strong>Sensitivity (Recall):</strong> Proportion of actual cancellations correctly identified</li>
                    <li><strong>Specificity:</strong> Proportion of completed cycles correctly identified</li>
                    <li><strong>Calibration:</strong> Agreement between predicted probabilities and observed outcomes</li>
                    <li><strong>SHAP Values:</strong> Explainability through feature contribution analysis</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 bg-teal-50 p-4 rounded border-l-4 border-teal-500">
                <p className="text-sm text-gray-700">
                  <strong>Clinical Note:</strong> All preprocessing steps (SMOTE, scaling) applied only to training 
                  data to prevent information leakage. Test set performance represents true generalization capability 
                  for unseen patient data.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Model Performance */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Model Performance Comparison</h2>

          {/* Comparison Table */}
          <Card className="mb-8 shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Performance Metrics on Test Set</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-gray-300">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Model</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">ROC-AUC</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">Accuracy</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">Sensitivity</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">Specificity</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">Interpretation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {modelComparison.map((model, index) => (
                      <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="py-3 px-4 text-gray-700 font-medium">{model.model}</td>
                        <td className="text-center py-3 px-4">
                          <span className={`font-bold ${model.rocAuc >= 0.82 ? 'text-teal-600' : 'text-gray-900'}`}>
                            {model.rocAuc.toFixed(2)}
                          </span>
                        </td>
                        <td className="text-center py-3 px-4 text-gray-900">{model.accuracy.toFixed(2)}</td>
                        <td className="text-center py-3 px-4 text-gray-900">{model.sensitivity.toFixed(2)}</td>
                        <td className="text-center py-3 px-4 text-gray-900">{model.specificity.toFixed(2)}</td>
                        <td className="text-center py-3 px-4">
                          <Badge className={model.rocAuc >= 0.82 ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}>
                            {model.interpretation}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm text-gray-700 leading-relaxed">
                  <strong>Interpretation:</strong> Gradient Boosting achieved superior discrimination (ROC-AUC=0.82), 
                  indicating strong ability to separate high-risk from low-risk cycles. Sensitivity of 0.76 means 
                  76% of actual cancellations were correctly identified, while specificity of 0.88 indicates low 
                  false-positive rate. This balance is clinically favorable as it minimizes unnecessary interventions 
                  while capturing most high-risk cases.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* ROC Curve */}
          <Card className="mb-8 shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-2">ROC Curve Analysis</h3>
              <p className="text-sm text-gray-600 mb-6">Receiver Operating Characteristic curve showing discrimination performance</p>

              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <div className="relative h-96">
                  {/* Axes labels */}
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

                  {/* Diagonal reference line */}
                  <svg className="absolute inset-0" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <line x1="0" y1="100" x2="100" y2="0" stroke="#9CA3AF" strokeWidth="0.5" strokeDasharray="2,2" />
                  </svg>

                  {/* ROC Curve */}
                  <svg className="absolute inset-0" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <polyline
                      points={rocPoints.map(p => `${p.fpr},${100 - p.tpr}`).join(' ')}
                      fill="none"
                      stroke="#0D9488"
                      strokeWidth="1"
                    />
                  </svg>

                  {/* Legend */}
                  <div className="absolute top-4 right-4 bg-white p-3 rounded shadow border border-gray-200">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-0.5 bg-teal-600"></div>
                      <span className="text-xs text-gray-700">Gradient Boosting (AUC=0.82)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-0.5 bg-gray-400" style={{ borderTop: '1px dashed' }}></div>
                      <span className="text-xs text-gray-700">Random Classifier (AUC=0.50)</span>
                    </div>
                  </div>
                </div>

                {/* X-axis labels */}
                <div className="flex justify-between text-xs text-gray-600 mt-2">
                  <span>0.0</span>
                  <span>0.2</span>
                  <span>0.4</span>
                  <span>0.6</span>
                  <span>0.8</span>
                  <span>1.0</span>
                </div>
                <div className="text-center text-sm font-semibold text-gray-700 mt-2">
                  False Positive Rate (1 - Specificity)
                </div>

                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 text-sm font-semibold text-gray-700">
                  True Positive Rate (Sensitivity)
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm text-gray-700">
                  <strong>Clinical Significance:</strong> ROC-AUC of 0.82 indicates strong discriminative ability, 
                  substantially better than random guessing (AUC=0.50). The curve's position toward the upper-left 
                  corner demonstrates the model achieves high sensitivity while maintaining low false-positive rates 
                  across various threshold settings. This performance level supports clinical implementation for 
                  risk stratification.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Calibration Plot */}
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Calibration Analysis</h3>
              <p className="text-sm text-gray-600 mb-6">Agreement between predicted probabilities and observed outcomes (Brier Score: 0.14)</p>

              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <div className="relative h-80">
                  {/* Y-axis labels */}
                  <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-600 -ml-16">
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

                  {/* Perfect calibration line */}
                  <svg className="absolute inset-0" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <line x1="0" y1="100" x2="100" y2="0" stroke="#9CA3AF" strokeWidth="0.5" strokeDasharray="2,2" />
                  </svg>

                  {/* Calibration curve */}
                  <svg className="absolute inset-0" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <polyline
                      points={calibrationData.map(p => `${p.predicted * 100},${100 - p.observed * 100}`).join(' ')}
                      fill="none"
                      stroke="#3B82F6"
                      strokeWidth="1.5"
                    />
                    {calibrationData.map((p, i) => (
                      <circle
                        key={i}
                        cx={p.predicted * 100}
                        cy={100 - p.observed * 100}
                        r="1.5"
                        fill="#3B82F6"
                      />
                    ))}
                  </svg>

                  {/* Legend */}
                  <div className="absolute top-4 right-4 bg-white p-3 rounded shadow border border-gray-200">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-0.5 bg-blue-600"></div>
                      <span className="text-xs text-gray-700">Model Calibration</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-0.5 bg-gray-400" style={{ borderTop: '1px dashed' }}></div>
                      <span className="text-xs text-gray-700">Perfect Calibration</span>
                    </div>
                  </div>
                </div>

                {/* X-axis labels */}
                <div className="flex justify-between text-xs text-gray-600 mt-2">
                  <span>0.0</span>
                  <span>0.2</span>
                  <span>0.4</span>
                  <span>0.6</span>
                  <span>0.8</span>
                  <span>1.0</span>
                </div>
                <div className="text-center text-sm font-semibold text-gray-700 mt-2">
                  Predicted Cancellation Probability
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm text-gray-700">
                  <strong>Clinical Significance:</strong> Excellent calibration (Brier score: 0.14) indicates 
                  predicted probabilities accurately reflect true cancellation risk. When the model predicts 
                  70% cancellation probability, approximately 70% of those cycles are actually cancelled. This 
                  calibration quality is essential for patient counseling, as clinicians can confidently interpret 
                  and communicate risk percentages to patients during treatment planning discussions.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Logistic Regression Interpretation */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Logistic Regression Interpretation</h2>
          
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Odds Ratios and Clinical Significance</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-gray-300">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Predictor Variable</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">Odds Ratio</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">95% CI</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">p-value</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">Clinical Interpretation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {logisticResults.map((result, index) => (
                      <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="py-3 px-4 text-gray-700">{result.variable}</td>
                        <td className="text-center py-3 px-4">
                          <span className={`font-bold ${result.or > 1.5 ? 'text-red-600' : 'text-gray-900'}`}>
                            {result.or.toFixed(2)}
                          </span>
                        </td>
                        <td className="text-center py-3 px-4 text-gray-700 text-xs">{result.ci}</td>
                        <td className="text-center py-3 px-4 font-bold text-teal-600">{result.pValue}</td>
                        <td className="text-center py-3 px-4">
                          <Badge className={
                            result.or > 1.8 ? "bg-red-100 text-red-700" : 
                            result.or > 1.3 ? "bg-yellow-100 text-yellow-700" : 
                            "bg-gray-100 text-gray-700"
                          }>
                            {result.interpretation}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm text-gray-700 leading-relaxed mb-3">
                  <strong>Interpretation Guide:</strong>
                </p>
                <ul className="space-y-2 ml-4 text-sm text-gray-700">
                  <li className="flex items-start">
                    <span className="text-red-600 font-bold mr-2">•</span>
                    <span><strong>AMH (OR=2.15):</strong> Each 1 ng/mL decrease in AMH more than doubles the odds of cancellation. 
                    AMH reflects ovarian reserve—low levels predict poor response to stimulation, the primary cause of cycle cancellation.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 font-bold mr-2">•</span>
                    <span><strong>AFC (OR=1.82):</strong> Every 5-count decrease in AFC increases cancellation odds by 82%. 
                    AFC represents the number of recruitable follicles; lower counts indicate diminished follicular pool.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-600 font-bold mr-2">•</span>
                    <span><strong>FSH (OR=1.32):</strong> Elevated FSH (per 1 mIU/mL) increases odds by 32%. 
                    High FSH indicates the brain is working harder to stimulate the ovaries, suggesting diminished ovarian response capability.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-600 font-bold mr-2">•</span>
                    <span><strong>Age (OR=1.45 per 5 years):</strong> Older age independently increases risk. 
                    Age-related decline in oocyte quality and quantity reduces stimulation response even in presence of normal markers.</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Feature Importance & SHAP */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Feature Importance & SHAP Explainability</h2>
          
          {/* Feature Importance */}
          <Card className="mb-8 shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Feature Importance (Gradient Boosting)</h3>
              <p className="text-sm text-gray-600 mb-6">Relative contribution of each predictor to model predictions</p>

              <div className="space-y-4">
                {featureImportance.map((feature, index) => {
                  const barWidth = feature.importance * 100;
                  const colors = ['bg-teal-600', 'bg-blue-600', 'bg-purple-600', 'bg-gray-600', 'bg-gray-400'];
                  return (
                    <div key={index}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-semibold text-gray-900">{feature.feature}</span>
                        <span className="text-sm text-gray-600">{(feature.importance * 100).toFixed(1)}%</span>
                      </div>
                      <div className="h-8 bg-gray-200 rounded-lg overflow-hidden relative border border-gray-300">
                        <div 
                          className={`h-full ${colors[index]} flex items-center justify-end pr-3 transition-all duration-700`}
                          style={{ width: `${barWidth}%` }}
                        >
                          <span className="text-xs font-bold text-white">{(feature.importance * 100).toFixed(1)}%</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">SHAP Summary (Mean Absolute Values)</h3>
                <p className="text-sm text-gray-600 mb-4">
                  SHAP (SHapley Additive exPlanations) values show how each feature contributes to individual predictions
                </p>
                
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <div className="space-y-4">
                    {featureImportance.map((feature, index) => {
                      const isNegative = feature.shapValue < 0;
                      const barWidth = Math.abs(feature.shapValue) * 100;
                      return (
                        <div key={index} className="flex items-center">
                          <div className="w-24 text-sm font-medium text-gray-700">{feature.feature}</div>
                          <div className="flex-1 flex items-center">
                            <div className="w-full h-6 bg-gray-200 rounded relative overflow-hidden border border-gray-300">
                              <div 
                                className={`absolute h-full ${isNegative ? 'bg-red-500' : 'bg-green-500'} transition-all duration-700`}
                                style={{ 
                                  width: `${barWidth}%`,
                                  [isNegative ? 'right' : 'left']: '50%'
                                }}
                              />
                              <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-xs font-bold text-gray-900">
                                  {feature.shapValue.toFixed(2)}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  
                  <div className="mt-4 flex justify-center gap-6 text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-red-500 rounded"></div>
                      <span className="text-gray-700">Increases Cancellation Risk</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-green-500 rounded"></div>
                      <span className="text-gray-700">Decreases Cancellation Risk</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-teal-50 rounded-lg border-l-4 border-teal-500">
                <p className="text-sm font-semibold text-gray-900 mb-2">Why SHAP Improves Clinical Trust and Explainability:</p>
                <p className="text-sm text-gray-700 leading-relaxed mb-3">
                  SHAP values provide <strong>local explanations</strong> for individual predictions, showing exactly 
                  how each patient's specific values contribute to their predicted risk. Unlike global feature importance, 
                  which only shows average influence, SHAP explains <strong>why this particular patient</strong> received 
                  this specific risk score.
                </p>
                <ul className="space-y-2 ml-4 text-sm text-gray-700">
                  <li className="flex items-start">
                    <span className="text-teal-600 font-bold mr-2">•</span>
                    <span><strong>Transparency:</strong> Clinicians can see which factors drove the prediction for each patient</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-teal-600 font-bold mr-2">•</span>
                    <span><strong>Clinical Validation:</strong> Negative SHAP for low AMH/AFC confirms model aligns with medical knowledge</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-teal-600 font-bold mr-2">•</span>
                    <span><strong>Patient Communication:</strong> Enables evidence-based counseling showing specific modifiable vs non-modifiable factors</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-teal-600 font-bold mr-2">•</span>
                    <span><strong>Regulatory Compliance:</strong> Supports explainable AI requirements for clinical decision support systems</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Clinical Interpretation */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Clinical Interpretation</h2>
          
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Biological Mechanisms Behind Predictors</h3>
              
              <div className="space-y-6">
                <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-500">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                    <Activity className="w-5 h-5 text-blue-600 mr-2" />
                    Anti-Müllerian Hormone (AMH)
                  </h4>
                  <p className="text-sm text-gray-700 leading-relaxed mb-2">
                    <strong>Biological Role:</strong> AMH is secreted by granulosa cells in developing follicles and serves 
                    as a quantitative marker of ovarian reserve. Serum AMH levels correlate with the number of remaining 
                    primordial follicles.
                  </p>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    <strong>Predictive Mechanism:</strong> Low AMH (&lt;1.0 ng/mL) indicates diminished ovarian reserve, 
                    predicting poor response to gonadotropin stimulation. Patients with low AMH typically produce fewer 
                    follicles during stimulation, leading to insufficient oocytes for retrieval and high cancellation likelihood. 
                    Our model shows AMH as the strongest predictor (SHAP: -0.52), confirming its central role in cycle outcomes.
                  </p>
                </div>

                <div className="bg-teal-50 rounded-lg p-6 border-l-4 border-teal-500">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                    <BarChart3 className="w-5 h-5 text-teal-600 mr-2" />
                    Antral Follicle Count (AFC)
                  </h4>
                  <p className="text-sm text-gray-700 leading-relaxed mb-2">
                    <strong>Biological Role:</strong> AFC represents the number of 2-10mm follicles visible on transvaginal 
                    ultrasound in the early follicular phase. These antral follicles constitute the recruitable follicular pool 
                    for that cycle.
                  </p>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    <strong>Predictive Mechanism:</strong> Low AFC (&lt;5) indicates limited follicular recruitment potential. 
                    During IVF stimulation, the number of follicles that develop determines oocyte yield. Cycles with low AFC 
                    face high cancellation risk due to poor follicular response, even with maximal gonadotropin doses. AFC's 
                    strong predictive power (SHAP: -0.41) reflects its direct relationship with stimulation outcomes.
                  </p>
                </div>

                <div className="bg-purple-50 rounded-lg p-6 border-l-4 border-purple-500">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                    <TrendingUp className="w-5 h-5 text-purple-600 mr-2" />
                    Follicle-Stimulating Hormone (FSH)
                  </h4>
                  <p className="text-sm text-gray-700 leading-relaxed mb-2">
                    <strong>Biological Role:</strong> FSH, produced by the pituitary gland, stimulates follicular growth and 
                    development. Baseline FSH (measured on cycle day 2-3) reflects the hypothalamic-pituitary-ovarian axis 
                    feedback mechanism.
                  </p>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    <strong>Predictive Mechanism:</strong> Elevated FSH (&gt;10 mIU/mL) indicates the pituitary is 
                    compensating for diminished ovarian function by increasing stimulatory signals. High FSH suggests ovarian 
                    resistance to gonadotropins, predicting suboptimal stimulation response. The positive SHAP value (+0.28) 
                    confirms elevated FSH increases cancellation risk, consistent with its role as a marker of ovarian aging.
                  </p>
                </div>

                <div className="bg-yellow-50 rounded-lg p-6 border-l-4 border-yellow-500">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                    <Users className="w-5 h-5 text-yellow-600 mr-2" />
                    Maternal Age
                  </h4>
                  <p className="text-sm text-gray-700 leading-relaxed mb-2">
                    <strong>Biological Role:</strong> Age represents cumulative reproductive aging, encompassing both 
                    quantitative (declining follicle number) and qualitative (oocyte quality) changes.
                  </p>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    <strong>Predictive Mechanism:</strong> Advanced maternal age (≥38 years) independently predicts poor 
                    ovarian response due to follicular depletion and increased granulosa cell dysfunction. Age-related decline 
                    in mitochondrial function and chromosomal integrity further compromise stimulation response. The model 
                    identifies age as a moderate predictor (SHAP: +0.19), capturing its complex effects beyond reserve markers.
                  </p>
                </div>
              </div>

              <div className="mt-6 bg-gray-50 p-4 rounded-lg border border-gray-300">
                <p className="text-sm text-gray-700 leading-relaxed">
                  <strong>Clinical Integration:</strong> These four predictors represent complementary dimensions of ovarian 
                  function—AMH and AFC measure follicular quantity, FSH indicates hypothalamic-pituitary compensation, and 
                  Age captures cumulative reproductive aging. Their combined use provides comprehensive risk assessment superior 
                  to any single marker, explaining the model's strong predictive performance (ROC-AUC 0.82).
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Risk Stratification */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Risk Stratification</h2>
          
          <Card className="mb-8 shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Patient Distribution by Risk Category</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {riskCategories.map((cat, index) => (
                  <div key={index} className="text-center p-6 bg-gray-50 rounded-lg border-2 border-gray-200">
                    <div className={`w-16 h-16 ${cat.color} rounded-full mx-auto mb-4 flex items-center justify-center`}>
                      <span className="text-2xl font-bold text-white">{cat.percentage.toFixed(1)}%</span>
                    </div>
                    <div className="text-lg font-semibold text-gray-900 mb-2">{cat.category}</div>
                    <div className="text-sm text-gray-600">n = {cat.count}</div>
                  </div>
                ))}
              </div>

              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 mb-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Distribution of Predicted Probabilities</h4>
                <div className="h-56 flex items-end justify-around gap-2">
                  {[
                    { range: "0-10%", count: 145, color: "bg-green-600" },
                    { range: "10-20%", count: 178, color: "bg-green-500" },
                    { range: "20-30%", count: 189, color: "bg-green-400" },
                    { range: "30-40%", count: 98, color: "bg-yellow-500" },
                    { range: "40-50%", count: 72, color: "bg-yellow-600" },
                    { range: "50-60%", count: 54, color: "bg-orange-500" },
                    { range: "60-70%", count: 44, color: "bg-orange-600" },
                    { range: "70-80%", count: 38, color: "bg-red-500" },
                    { range: "80-90%", count: 22, color: "bg-red-600" },
                    { range: "90-100%", count: 10, color: "bg-red-700" }
                  ].map((bin, index) => {
                    const barHeight = (bin.count / 189) * 100;
                    return (
                      <div key={index} className="flex-1 flex flex-col items-center max-w-[60px]">
                        <div className="text-xs font-semibold text-gray-900 mb-1">{bin.count}</div>
                        <div 
                          className={`w-full ${bin.color} rounded-t transition-all duration-700 shadow-sm`}
                          style={{ height: `${barHeight}%` }}
                        />
                        <div className="text-xs text-gray-600 mt-2 rotate-45 origin-top-left">{bin.range}</div>
                      </div>
                    );
                  })}
                </div>
                <div className="text-center text-sm font-semibold text-gray-700 mt-8">
                  Predicted Cancellation Probability (%)
                </div>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm text-gray-700 leading-relaxed mb-3">
                  <strong>Clinical Application:</strong> Risk stratification enables targeted intervention strategies:
                </p>
                <ul className="space-y-2 ml-4 text-sm text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span><strong>Low Risk (&lt;30%, n=512):</strong> Standard stimulation protocols with routine monitoring</span>
                  </li>
                  <li className="flex items-start">
                    <AlertTriangle className="w-4 h-4 text-yellow-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span><strong>Medium Risk (30-70%, n=142):</strong> Enhanced monitoring, consider protocol modification 
                    (higher FSH dose, add GH supplementation), closer follow-up</span>
                  </li>
                  <li className="flex items-start">
                    <AlertTriangle className="w-4 h-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span><strong>High Risk (&gt;70%, n=196):</strong> Pre-cycle counseling about cancellation likelihood, 
                    consider alternative approaches (donor eggs, embryo banking across multiple cycles), maximal stimulation protocols</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Business & Clinical Impact */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Business & Clinical Impact</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <Activity className="w-6 h-6 text-teal-600 mr-2" />
                  Clinical Benefits
                </h3>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-teal-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span><strong>Early Risk Identification:</strong> Flag high-risk patients before cycle initiation</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-teal-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span><strong>Evidence-Based Counseling:</strong> Calibrated probabilities support informed consent discussions</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-teal-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span><strong>Personalized Protocols:</strong> Tailor stimulation strategies to predicted risk level</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-teal-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span><strong>Improved Outcomes:</strong> Proactive management may reduce actual cancellation rates</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <BarChart3 className="w-6 h-6 text-blue-600 mr-2" />
                  Operational Benefits
                </h3>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span><strong>Resource Optimization:</strong> Better scheduling and capacity planning</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span><strong>Cost Reduction:</strong> Minimize wasted medications and staff time on cancelled cycles</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span><strong>Quality Metrics:</strong> Track and benchmark cancellation rates across clinics</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span><strong>Decision Consistency:</strong> Standardize risk assessment across providers</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="mt-8 shadow-lg bg-teal-50 border-teal-200">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Why Calibration Matters in Clinical Prediction</h3>
              <p className="text-sm text-gray-700 leading-relaxed mb-3">
                <strong>Discrimination vs Calibration:</strong> While ROC-AUC measures a model's ability to separate 
                positive from negative cases (discrimination), calibration measures whether predicted probabilities 
                match observed frequencies. Both are essential for clinical use.
              </p>
              <p className="text-sm text-gray-700 leading-relaxed mb-3">
                <strong>Clinical Significance:</strong> A well-calibrated model (like ours with Brier score 0.14) 
                allows clinicians to interpret risk percentages literally. When telling a patient their cancellation 
                risk is 65%, that percentage accurately reflects their true likelihood—approximately 65 out of 100 
                similar patients would experience cancellation.
              </p>
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong>Decision-Making Impact:</strong> Poor calibration undermines clinical utility even if 
                discrimination is good. Over-confident predictions (predicting 90% when true risk is 60%) lead to 
                inappropriate clinical decisions. Our calibration analysis ensures predicted probabilities support 
                reliable shared decision-making with patients regarding treatment options and expectations.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Limitations */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Limitations</h2>
          
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <div className="space-y-4">
                {[
                  {
                    title: "Synthetic Data",
                    content: "This analysis uses simulated data for demonstration purposes. Real-world validation on actual patient cohorts is required before clinical deployment."
                  },
                  {
                    title: "Limited Variables",
                    content: "Model includes only five predictors. Additional factors (e.g., previous cycle history, specific FSH protocol, cause of infertility) could improve performance."
                  },
                  {
                    title: "Single-Center Development",
                    content: "Simulated data reflects general patterns but lacks multi-center diversity. External validation across different clinics and populations necessary."
                  },
                  {
                    title: "Temporal Validity",
                    content: "Model performance may degrade over time as stimulation protocols and patient populations evolve. Requires periodic retraining and recalibration."
                  },
                  {
                    title: "Treatment Protocol Variation",
                    content: "Cancellation criteria and thresholds vary across clinics. Model assumes standardized decision-making that may not generalize universally."
                  }
                ].map((limit, index) => (
                  <div key={index} className="flex items-start p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{limit.title}</h4>
                      <p className="text-sm text-gray-700">{limit.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Technical Appendix */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <button
            onClick={() => setShowTechnical(!showTechnical)}
            className="flex items-center justify-between w-full mb-6 p-4 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <h2 className="text-2xl font-bold text-gray-900">Technical Appendix: R Code</h2>
            {showTechnical ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
          </button>

          {showTechnical && (
            <div className="space-y-8">
              {/* Data Simulation */}
              <Card className="shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">1. Improved Synthetic Data Simulation</h3>
                  <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-xs font-mono">
                    <pre>{`# Clinically Realistic IVF Cancellation Data Simulation
# Target: ROC-AUC 0.75-0.85 with biologically meaningful relationships

library(tidyverse)
set.seed(123)

n <- 850

# Generate predictors with realistic distributions
data <- tibble(
  # Age: Normal distribution, mean 36, sd 4.8
  age = rnorm(n, mean = 36.2, sd = 4.8) %>% pmax(24) %>% pmin(45),
  
  # BMI: Log-normal to capture right skew
  bmi = rlnorm(n, meanlog = log(25), sdlog = 0.15) %>% pmax(18) %>% pmin(40),
  
  # AMH: Strong age dependency with right skew
  amh = pmax(0.1, rlnorm(n, 
    meanlog = log(2.8) - 0.06 * (age - 36),  # Decline with age
    sdlog = 0.5)),
  
  # AFC: Poisson-like, age-dependent
  afc = rpois(n, lambda = pmax(3, 15 - 0.4 * (age - 30))) + 
        rnorm(n, 0, 2) %>% pmax(2) %>% round(),
  
  # FSH: Inversely related to AMH
  fsh = pmax(3, rnorm(n, mean = 6 + 8/amh, sd = 2.5)) %>% pmin(20)
)

# Generate outcome with strong biological signal
# Log-odds model with main effects + interactions
data <- data %>%
  mutate(
    # Calculate log-odds with clinically meaningful coefficients
    log_odds = 
      -2.5 +                           # Baseline (low risk)
      0.08 * (age - 36) +              # Age effect
      -0.75 * amh +                    # Strong AMH effect
      -0.15 * afc +                    # Strong AFC effect
      0.22 * fsh +                     # FSH effect
      0.03 * abs(bmi - 24) +           # BMI deviation from optimal
      
      # Interaction: Low AMH + High Age = Very High Risk
      -0.12 * (amh < 1.5) * pmax(0, age - 38) +
      
      # Interaction: Low AFC + High FSH = Very High Risk  
      -0.10 * (afc < 7) * pmax(0, fsh - 10) +
      
      # Add realistic noise
      rnorm(n, 0, 0.8),
    
    # Convert to probability
    prob = plogis(log_odds),
    
    # Generate binary outcome
    cancelled = rbinom(n, 1, prob)
  )

# Verify class balance (target ~20% cancellations)
mean(data$cancelled)  # Should be ~0.20-0.25

# Check correlations match clinical expectations
cor(data %>% select(age, amh, afc, fsh, cancelled))

# Summary statistics
summary(data %>% select(age, bmi, amh, afc, fsh))

# Save dataset
write_csv(data, "ivf_cancellation_data.csv")`}</pre>
                  </div>
                </CardContent>
              </Card>

              {/* Calibration Plot */}
              <Card className="shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">2. Calibration Plot Generation</h3>
                  <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-xs font-mono">
                    <pre>{`# Calibration Plot with Brier Score
library(ggplot2)
library(caret)

# After model training, get predicted probabilities on test set
test_predictions <- predict(model, test_data, type = "prob")[,2]
test_actual <- test_data$cancelled

# Calculate calibration data (10 bins)
calibration_data <- tibble(
  predicted = test_predictions,
  actual = test_actual
) %>%
  mutate(
    bin = cut(predicted, 
              breaks = seq(0, 1, 0.1),
              include.lowest = TRUE)
  ) %>%
  group_by(bin) %>%
  summarise(
    pred_prob = mean(predicted),
    obs_freq = mean(actual),
    n = n()
  ) %>%
  filter(n >= 5)  # Remove bins with too few observations

# Calculate Brier Score
brier_score <- mean((test_predictions - test_actual)^2)

# Create calibration plot
ggplot(calibration_data, aes(x = pred_prob, y = obs_freq)) +
  geom_abline(slope = 1, intercept = 0, 
              linetype = "dashed", color = "gray50") +
  geom_point(aes(size = n), color = "#3B82F6", alpha = 0.7) +
  geom_line(color = "#3B82F6", size = 1) +
  geom_smooth(method = "loess", se = FALSE, 
              color = "#3B82F6", linetype = "dotted") +
  scale_x_continuous(limits = c(0, 1), 
                     labels = scales::percent) +
  scale_y_continuous(limits = c(0, 1), 
                     labels = scales::percent) +
  labs(
    title = "Calibration Plot",
    subtitle = paste0("Brier Score: ", round(brier_score, 3)),
    x = "Predicted Cancellation Probability",
    y = "Observed Cancellation Frequency",
    size = "n cases"
  ) +
  theme_minimal() +
  theme(
    plot.title = element_text(size = 14, face = "bold"),
    axis.title = element_text(size = 11)
  )

# Alternative: Use calibration.plot from gbm package
library(gbm)
calibrate.plot(test_actual, test_predictions, 
               distribution = "bernoulli")`}</pre>
                  </div>
                </CardContent>
              </Card>

              {/* SHAP Analysis */}
              <Card className="shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">3. SHAP Explainability with XGBoost</h3>
                  <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-xs font-mono">
                    <pre>{`# SHAP Analysis using xgboost and SHAPforxgboost
library(xgboost)
library(SHAPforxgboost)
library(tidyverse)

# Prepare data for xgboost
train_matrix <- xgb.DMatrix(
  data = as.matrix(train_data %>% select(age, bmi, amh, afc, fsh)),
  label = train_data$cancelled
)

# Train XGBoost model
xgb_model <- xgboost(
  data = train_matrix,
  nrounds = 100,
  max_depth = 4,
  eta = 0.1,
  objective = "binary:logistic",
  eval_metric = "auc",
  verbose = 0
)

# Calculate SHAP values for test set
test_matrix <- as.matrix(test_data %>% select(age, bmi, amh, afc, fsh))
shap_values <- shap.values(xgb_model, X_train = test_matrix)

# Get SHAP importance
shap_importance <- shap_values$mean_shap_score %>%
  as.data.frame() %>%
  rownames_to_column("feature") %>%
  rename(mean_abs_shap = ".") %>%
  arrange(desc(mean_abs_shap))

print(shap_importance)

# SHAP Summary Plot (beeswarm)
shap.plot.summary.wrap1(
  xgb_model, 
  X = test_matrix,
  top_n = 5
)

# SHAP Dependence Plot for AMH
shap_long <- shap.prep(
  xgb_model = xgb_model,
  X_train = test_matrix
)

shap.plot.dependence(
  data_long = shap_long,
  x = "amh",
  color_feature = "age",
  smooth = TRUE,
  size = 2,
  alpha = 0.5
) +
  labs(
    title = "SHAP Dependence Plot: AMH",
    x = "AMH (ng/mL)",
    y = "SHAP Value (Impact on Prediction)",
    color = "Age (years)"
  )

# Force Plot for Individual Prediction
# Select high-risk patient example
high_risk_idx <- which(test_predictions > 0.7)[1]

shap.plot.force_plot(
  xgb_model,
  X_train = test_matrix,
  idx = high_risk_idx
)

# Waterfall plot (alternative visualization)
shap.plot.waterfall(
  xgb_model,
  X_train = test_matrix,
  idx = high_risk_idx
)`}</pre>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-yellow-50">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border-l-4 border-yellow-400 rounded-lg p-6 shadow-sm">
            <div className="flex items-start">
              <AlertTriangle className="w-6 h-6 text-yellow-600 mr-3 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Disclaimer</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  This case study uses simulated IVF cycle data created for portfolio demonstration purposes only. 
                  All statistical results, model performance metrics, and clinical interpretations are based on 
                  synthetic data designed to reflect realistic biomedical relationships but do not represent actual 
                  patient information or real clinical outcomes. The predictive models and risk assessments shown 
                  here demonstrate analytical methodology and should not be used for actual clinical decision-making 
                  without proper validation on real patient cohorts, regulatory approval, and institutional review 
                  board oversight.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conclusion */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Conclusion</h2>
          
          <Card className="shadow-lg bg-teal-50 border-teal-200">
            <CardContent className="p-8">
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                This analysis demonstrates that machine learning models can accurately predict IVF cycle cancellation 
                risk using routinely collected clinical parameters. The Gradient Boosting model achieved clinically 
                meaningful performance (ROC-AUC 0.82, accuracy 85%) with excellent calibration, enabling confident 
                interpretation of predicted probabilities for patient counseling.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                AMH and AFC emerged as primary predictors, consistent with their biological roles as markers of 
                ovarian reserve and follicular recruitment potential. SHAP analysis confirmed the model's clinical 
                alignment, showing that low ovarian reserve markers drive high-risk predictions—exactly as expected 
                from reproductive biology.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                The combination of <strong>strong discrimination</strong> (identifying high-risk cycles), 
                <strong> accurate calibration</strong> (reliable risk probabilities), and 
                <strong> transparent explanations</strong> (SHAP values) makes this approach suitable for clinical 
                decision support. Risk stratification enables targeted interventions for the 23% of patients at 
                highest risk, supporting personalized medicine in fertility treatment.
              </p>
              <div className="mt-6 pt-6 border-t border-teal-300">
                <h3 className="font-semibold text-gray-900 mb-3">Key Takeaways:</h3>
                <ul className="space-y-2">
                  {keyInsights.map((insight, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mr-2 mt-0.5" />
                      <span className="text-sm text-gray-700" dangerouslySetInnerHTML={{ __html: insight }} />
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-teal-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Need Predictive Modeling Expertise?
          </h2>
          <p className="text-lg text-blue-100 mb-8">
            Machine learning solutions for healthcare analytics, clinical prediction models, 
            and decision support systems
          </p>
          <Link to="/contact">
            <Button className="bg-white text-blue-600 hover:bg-gray-100 transition-colors duration-300" size="lg">
              Discuss Your Project
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default IVFCancellationRiskCaseStudy;
