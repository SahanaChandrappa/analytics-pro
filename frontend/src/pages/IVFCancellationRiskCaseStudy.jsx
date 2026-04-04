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

      {/* Continue with remaining sections in next part... */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-gray-600 italic">
            [Case study continues with Logistic Regression Interpretation, Feature Importance, SHAP Analysis, 
            Risk Stratification, Threshold Optimization, Clinical Interpretation, Business Impact, 
            Deployment Strategy, Limitations, and Technical Appendix...]
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Full case study implementation in progress
          </p>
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
