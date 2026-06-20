import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Card, CardContent } from '../components/ui/card';
import { CheckCircle2, Users, Heart, Building2, GraduationCap, Shield, TrendingUp, Activity, Brain, ClipboardList, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Services = () => {
  const coreServices = [
    {
      title: "Reproductive & IVF Analytics",
      icon: Heart,
      emoji: "🧬",
      perfectFor: [
        "IVF clinics and fertility centers",
        "Embryology labs",
        "Fertility specialists"
      ],
      whatWeDeliver: [
        "IVF outcome and cycle analysis (clinical pregnancy, live birth rates)",
        "KPI dashboards for clinic and lab performance",
        "Predictive modelling for treatment success probability",
        "Annual success rate reports (patient-facing and regulatory-ready)"
      ],
      regulatoryAlignment: [
        "NARI (India) registry requirements",
        "UAE healthcare reporting frameworks",
        "International benchmarking (ISAR, ESHRE)"
      ],
      helpsWith: "Helps clinics improve transparency, credibility, and outcome tracking."
    },
    {
      title: "Clinical & Healthcare Analytics",
      icon: Building2,
      emoji: "🏥",
      perfectFor: [
        "Hospitals and healthcare providers",
        "Specialty clinics",
        "Healthcare startups"
      ],
      whatWeDeliver: [
        "Clinical data audit and quality assessment",
        "Patient outcome analysis and benchmarking",
        "KPI dashboards for departments and management",
        "Survey and patient satisfaction analysis",
        "Survival analysis (Kaplan-Meier, Cox regression models)"
      ],
      regulatoryNote: "Our approach is designed to support alignment with healthcare regulatory frameworks such as DHA, DOH, MOH (UAE), NABH (India), and JCI standards.",
      helpsWith: "Helps identify gaps, improve care quality, and support accreditation readiness."
    },
    {
      title: "Research & Academic Support",
      icon: GraduationCap,
      emoji: "📊",
      perfectFor: [
        "PhD and postgraduate students",
        "Medical researchers and clinicians",
        "Academic institutions"
      ],
      whatWeDeliver: [
        "Study design and sample size calculation",
        "Data analysis using R, SPSS, STATA, and Python",
        "Manuscript statistical review (journal-ready)",
        "Systematic review and meta-analysis (PRISMA)",
        "Results interpretation in clear, non-technical language"
      ],
      helpsWith: "Helps ensure high-quality research output and reduce rejection risk."
    }
  ];

  const keyCapabilities = [
    {
      icon: Shield,
      title: "Clinical Data Audit & Quality Assurance",
      description: "Ensure your data is accurate, consistent, and analysis-ready.",
      whatThisHelps: [
        "Identifying inconsistencies and data gaps",
        "Improving data reliability for reporting and research",
        "Supporting regulatory and audit requirements"
      ],
      keyFeatures: [
        "Data quality assessment",
        "Database validation",
        "Regulatory readiness support",
        "Audit trail documentation"
      ]
    },
    {
      icon: TrendingUp,
      title: "Outcome Optimization",
      description: "Improve patient and treatment outcomes through evidence-based insights.",
      whatThisHelps: [
        "Understanding factors affecting treatment success",
        "Identifying areas for clinical improvement",
        "Supporting outcome-driven decision-making"
      ],
      keyFeatures: [
        "Outcome measure analysis",
        "Performance benchmarking",
        "Treatment effectiveness evaluation",
        "Quality improvement strategies"
      ]
    },
    {
      icon: Activity,
      title: "Performance Monitoring & Dashboards",
      description: "Track and evaluate key performance indicators across healthcare operations.",
      whatThisHelps: [
        "Monitoring performance over time",
        "Identifying trends and operational gaps",
        "Supporting continuous improvement"
      ],
      keyFeatures: [
        "KPI dashboard development",
        "Trend and time-series analysis",
        "Continuous monitoring systems",
        "Actionable reporting"
      ]
    },
    {
      icon: Brain,
      title: "Predictive Modelling & Advanced Analytics",
      description: "Apply advanced statistical and machine learning techniques to drive proactive decisions.",
      whatThisHelps: [
        "Forecasting treatment success probabilities",
        "Identifying high-risk or high-impact factors",
        "Supporting proactive clinical strategies"
      ],
      keyFeatures: [
        "Predictive model development",
        "Risk stratification",
        "Machine learning applications",
        "Data-driven forecasting"
      ]
    },
    {
      icon: ClipboardList,
      title: "Survey & Questionnaire Data Analysis",
      description: "Extract meaningful insights from patient-reported and clinical datasets.",
      whatThisHelps: [
        "Understanding patient experience and satisfaction",
        "Analyzing questionnaire-based research"
      ],
      keyFeatures: [
        "Survey design and statistical analysis",
        "Questionnaire data interpretation",
        "Reporting and visualization"
      ]
    },
    {
      icon: FileText,
      title: "Publications & Research Support",
      description: "Comprehensive support for academic and clinical research projects.",
      whatThisHelps: [
        "Designing robust research methodologies",
        "Ensuring accurate and reliable statistical analysis",
        "Preparing results for publication"
      ],
      keyFeatures: [
        "Statistical methodology design",
        "Data analysis for research",
        "Results interpretation",
        "Manuscript review support"
      ]
    }
  ];

  const whatWeHelp = [
    "Improve IVF success rate reporting and patient trust",
    "Support regulatory and accreditation readiness",
    "Enable confident, data-driven clinical decisions",
    "Strengthen research quality and publication success",
    "Monitor and improve healthcare performance"
  ];

  const whoWeWorkWith = [
    'Fertility clinics and IVF centers',
    'Hospitals and healthcare providers',
    'Healthcare startups',
    'Clinical research teams',
    'Academic researchers and students'
  ];

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Our Services - StatZen Analytics</title>
        <meta name="description" content="Expert biostatistics and healthcare analytics services for IVF clinics and hospitals in the UAE. Data-driven insights for better clinical outcomes." />
        <link rel="canonical" href="https://statzenanalytics.com/services" />
      </Helmet>
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Services
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6">
              Data-Driven Biostatistics & Healthcare Analytics
            </h2>
            <p className="text-lg text-gray-700 max-w-4xl mx-auto mb-4">
              At StatZen Analytics, we transform complex clinical and healthcare data into clear, actionable, and decision-ready insights.
            </p>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto mb-4">
              We support fertility clinics, hospitals, healthcare organizations, and research teams in improving outcomes, ensuring data quality, and aligning with regulatory and accreditation expectations across the UAE and India.
            </p>
            <p className="text-base text-gray-600 max-w-4xl mx-auto">
              Aligned with healthcare frameworks such as DHA, DOH, MOH (UAE), NABH (India), JCI, and NARI requirements.
            </p>
          </div>
        </div>
      </section>

      {/* What We Help You Achieve */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What We Help You Achieve
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {whatWeHelp.map((item, index) => (
              <div key={index} className="flex items-start space-x-3 bg-blue-50 p-4 rounded-lg">
                <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-800 font-medium">{item}</span>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-lg text-gray-700">
              Not sure where to start? Book a free consultation to discuss your specific needs.
            </p>
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Services
            </h2>
          </div>

          <div className="space-y-12">
            {coreServices.map((service, index) => (
              <Card key={index} className="border-gray-200 bg-white hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Side - Icon & Title */}
                    <div className="lg:col-span-4">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">
                          {service.emoji}
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    {/* Right Side - Details */}
                    <div className="lg:col-span-8 space-y-6">
                      {/* Perfect For */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Perfect for:</h4>
                        <ul className="space-y-2">
                          {service.perfectFor.map((item, idx) => (
                            <li key={idx} className="flex items-start space-x-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 mt-2" />
                              <span className="text-gray-700">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* What We Deliver */}
                      <div className="bg-blue-50 p-5 rounded-lg">
                        <h4 className="font-semibold text-gray-900 mb-3">What we deliver:</h4>
                        <ul className="space-y-2">
                          {service.whatWeDeliver.map((item, idx) => (
                            <li key={idx} className="flex items-start space-x-2">
                              <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-700 text-sm">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Regulatory Alignment or Note */}
                      {service.regulatoryAlignment && (
                        <div className="bg-gray-50 p-5 rounded-lg">
                          <h4 className="font-semibold text-gray-900 mb-3">Regulatory alignment:</h4>
                          <ul className="space-y-2">
                            {service.regulatoryAlignment.map((item, idx) => (
                              <li key={idx} className="flex items-start space-x-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-teal-600 flex-shrink-0 mt-2" />
                                <span className="text-gray-700 text-sm">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {service.regulatoryNote && (
                        <div className="bg-gray-50 p-5 rounded-lg">
                          <h4 className="font-semibold text-gray-900 mb-2">Regulatory adaptability:</h4>
                          <p className="text-gray-700 text-sm">{service.regulatoryNote}</p>
                        </div>
                      )}

                      {/* Helps With */}
                      <div className="border-l-4 border-teal-500 pl-4 py-2">
                        <p className="text-gray-700 italic">{service.helpsWith}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Key Capabilities */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Key Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {keyCapabilities.map((capability, index) => (
              <Card key={index} className="border-gray-200 hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <capability.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {capability.title}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm">
                    {capability.description}
                  </p>

                  {/* What this helps with */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 text-sm mb-2">What this helps with:</h4>
                    <ul className="space-y-1">
                      {capability.whatThisHelps.map((item, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-xs">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Key Features */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 text-sm mb-2">Key features:</h4>
                    <ul className="space-y-1">
                      {capability.keyFeatures.map((feature, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 mt-1.5" />
                          <span className="text-gray-700 text-xs">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Consulting Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A structured and collaborative approach to deliver reliable results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Initial Consultation',
                description: 'Understanding your objectives, data, and requirements'
              },
              {
                step: '02',
                title: 'Analysis Planning',
                description: 'Designing the appropriate statistical approach'
              },
              {
                step: '03',
                title: 'Data Analysis',
                description: 'Performing rigorous analysis with validation'
              },
              {
                step: '04',
                title: 'Results & Reporting',
                description: 'Delivering clear insights and actionable recommendations'
              }
            ].map((item, index) => (
              <div key={index} className="text-center relative">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  {item.description}
                </p>
                {/* Arrow connector */}
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-blue-300">
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-0 h-0 border-t-4 border-t-transparent border-b-4 border-b-transparent border-l-8 border-l-blue-300"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Work With */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Who We Work With
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {whoWeWorkWith.map((client, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0" />
                  <span className="text-lg font-medium text-gray-900">{client}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-teal-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-blue-50 mb-8">
            Whether you need support with IVF analytics, clinical data insights, or research analysis, 
            we help you turn data into confident decisions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300">
                Book a Free Consultation
              </button>
            </Link>
            <Link to="/contact">
              <button className="bg-teal-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-600 transition-colors duration-300">
                Discuss Your Project
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
