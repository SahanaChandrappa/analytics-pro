import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Card, CardContent } from '../components/ui/card';
import { CheckCircle2, Users, Heart, Building2, GraduationCap, Hospital, Microscope, TrendingUp, Activity, Brain, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Services = () => {
  const coreServices = [
    {
      title: "IVF & Fertility Analytics",
      icon: Heart,
      number: "01",
      tagline: "Improve IVF Success. Reduce Dropouts. Maximize Clinic Performance.",
      description: "Designed exclusively for fertility clinics and IVF centres, this solution helps you understand exactly what's driving clinical outcomes, patient retention, and operational performance.",
      whatWeDeliver: [
        "IVF Success Rate Analysis",
        "Patient Journey & Dropout Analytics",
        "Consultation-to-Treatment Conversion Analysis",
        "Cycle Cancellation Root Cause Analysis",
        "Embryology Laboratory Performance Analytics",
        "Annual Success Rate Reporting",
        "ESHRE & ISAR Benchmarking",
        "DHA / DOH / MOH Reporting Support",
        "Predictive Treatment Outcome Models"
      ],
      idealFor: "IVF Clinics, Fertility Centres, Embryology Laboratories",
      outcomes: [
        "Increase patient retention",
        "Improve pregnancy and live birth outcomes",
        "Reduce cycle cancellations",
        "Improve operational efficiency",
        "Generate board-ready performance reports"
      ]
    },
    {
      title: "Healthcare Performance Analytics",
      icon: Activity,
      number: "02",
      tagline: "Transform Clinical Data into Operational Excellence.",
      description: "Gain complete visibility into your hospital or clinic's performance through executive dashboards and advanced healthcare analytics.",
      whatWeDeliver: [
        "Executive KPI Dashboards",
        "Department Performance Analytics",
        "OPD & Patient Flow Analysis",
        "Patient Satisfaction Analytics",
        "Waiting Time Analysis",
        "Readmission & Length of Stay Analysis",
        "Revenue Performance Analytics",
        "Service Line Performance Reviews"
      ],
      idealFor: "Hospitals, Specialty Clinics, Polyclinics, Healthcare Groups",
      outcomes: [
        "Better operational decisions",
        "Improved patient experience",
        "Higher efficiency",
        "Increased revenue visibility",
        "Executive-level reporting"
      ]
    },
    {
      title: "Clinical Quality & Compliance Analytics",
      icon: CheckCircle2,
      number: "03",
      tagline: "Simplify Accreditation Through Better Data.",
      description: "Healthcare regulations require more than documentation, they require measurable performance. We help organizations monitor quality indicators and stay prepared for accreditation.",
      whatWeDeliver: [
        "DHA Analytics Support",
        "DOH & MOH Reporting",
        "JCI Performance Indicators",
        "Clinical Audit Analytics",
        "Quality Indicator Dashboards",
        "Accreditation Readiness Analytics",
        "Outcome Benchmarking",
        "Continuous Quality Improvement Reporting"
      ],
      idealFor: "Hospitals, IVF Clinics, Healthcare Networks, Quality Departments",
      outcomes: [
        "Simplify compliance",
        "Improve quality indicators",
        "Reduce reporting effort",
        "Support accreditation readiness"
      ]
    },
    {
      title: "Predictive Analytics & Decision Intelligence",
      icon: Brain,
      number: "04",
      tagline: "Move From Reactive Decisions to Predictive Healthcare.",
      description: "Leverage advanced statistical modelling and machine learning to anticipate risks, forecast demand, and optimize healthcare delivery.",
      whatWeDeliver: [
        "Predictive Treatment Success Models",
        "Patient Risk Stratification",
        "Clinical Forecasting",
        "Operational Forecasting",
        "Capacity Planning",
        "Machine Learning Applications",
        "Resource Optimization",
        "Decision Support Models"
      ],
      idealFor: "IVF Clinics, Hospitals, Healthcare Startups, Research Teams",
      outcomes: [
        "Earlier interventions",
        "Better resource planning",
        "Smarter clinical decisions",
        "Improved financial forecasting"
      ]
    },
    {
      title: "Research & Biostatistics",
      icon: GraduationCap,
      number: "05",
      tagline: "Statistical Expertise for High-Quality Clinical Research.",
      description: "From study design to publication, we provide end-to-end biostatistical support for researchers and healthcare organizations.",
      whatWeDeliver: [
        "Study Design",
        "Sample Size Calculation",
        "Statistical Analysis (R, SPSS, STATA & Python)",
        "Meta-analysis",
        "Survival Analysis",
        "Clinical Trial Statistics",
        "Manuscript Statistical Review",
        "Publication Support",
        "Survey Design & Analysis"
      ],
      idealFor: "Researchers, Universities, Healthcare Organizations, Pharmaceutical & Biotechnology Companies",
      outcomes: [
        "Stronger research methodology",
        "Faster publications",
        "Publication-ready statistical analysis",
        "Improved research quality"
      ]
    }
  ];

  const whatWeHelp = [
    "Reduce patient drop-out between cycles",
    "Lower cycle and procedure cancellation rates",
    "Improve consultation-to-treatment conversion",
    "Track OPD wait times and patient satisfaction",
    "Benchmark outcomes against ESHRE, ISAR, and JCI standards",
    "Prepare for DHA, DOH, and MOH accreditation and reporting",
    "Support publications and research with clean, structured data",
    "Enable confident, board-ready clinical decisions"
  ];

  const whoWeWorkWith = [
    {
      title: "IVF & Fertility Clinics",
      icon: Heart,
      subtitle: "IVF centres, fertility specialists, embryology labs",
      painPoints: [
        "Patients dropping out between cycles without explanation",
        "Cycle cancellation rates that aren't being tracked or acted on",
        "No clear picture of which protocols are driving success vs. failure",
        "Annual success rate reports that take weeks to produce manually",
        "ESHRE and ISAR international benchmarking gaps"
      ],
      metrics: "Patient retention rate · Cycle cancellation rate · Clinical pregnancy rate · Live birth rate · Protocol-level success comparison · Consultation-to-cycle conversion"
    },
    {
      title: "Hospitals & Multi-Specialty Centres",
      icon: Building2,
      subtitle: "Hospitals, department heads, healthcare administrators, COOs",
      painPoints: [
        "No visibility into department-level KPIs in a single view",
        "Readmission and complication rates that aren't being benchmarked",
        "Accreditation cycles (DHA, DOH, JCI) requiring data they don't have structured",
        "Length of stay and bed occupancy data sitting unused",
        "Research data that never makes it to publication"
      ],
      metrics: "Readmission rate · Length of stay · Bed occupancy · Department KPI trends · Complication rate · Accreditation readiness score"
    },
    {
      title: "Polyclinics & Specialty Clinics",
      icon: Hospital,
      subtitle: "Polyclinic managers, specialty clinic owners, medical directors",
      painPoints: [
        "OPD wait times affecting patient satisfaction and retention",
        "No tracking of consultation-to-procedure conversion",
        "Patient satisfaction data collected but never analysed",
        "DHA/DOH compliance reporting done manually and inconsistently",
        "Growth decisions made on gut feel rather than operational data"
      ],
      metrics: "OPD wait time · Patient satisfaction score · Consultation-to-procedure conversion · No-show and cancellation rate · Revenue per patient visit"
    },
    {
      title: "Healthcare Startups & Research Teams",
      icon: Microscope,
      subtitle: "Healthcare founders, clinical researchers, PhD students, academic institutions",
      painPoints: [
        "Investor decks that need credible outcome data, not just projections",
        "Research datasets that are messy, incomplete, or poorly structured",
        "Study designs that won't survive peer review",
        "Statistical analysis done without domain expertise",
        "Publication timelines at risk due to methodology gaps"
      ],
      metrics: "Study power and sample size · Statistical methodology robustness · Peer review revision cycles · Research timeline adherence"
    }
  ];

  const valueProposition = [
    {
      title: "Patient Retention",
      description: "Retaining 2–3 additional patients per month from drop-out prevention can recover AED 30,000–60,000+ annually."
    },
    {
      title: "Cycle Recovery",
      description: "A 5% reduction in cycle cancellation rate in a 200-cycle clinic recovers 10 cycles. and their associated revenue. per year."
    },
    {
      title: "Conversion Uplift",
      description: "A 5% improvement in consultation-to-treatment conversion compounds across every new patient enquiry your clinic receives."
    }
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
              At StatZen Analytics, we turn your clinical and operational data into decisions that protect revenue, improve outcomes, and build the patient trust that drives growth.
            </p>
            <p className="text-base text-gray-600 max-w-4xl mx-auto">
              We work with fertility clinics, hospitals, specialty clinics, polyclinics, and research teams across the UAE. aligned with DHA, DOH, MOH, JCI, and international healthcare frameworks.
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
        </div>
      </section>

      {/* Who We Work With */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Who We Work With
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We tailor our approach to the specific performance metrics and regulatory environment of each client type.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {whoWeWorkWith.map((client, index) => (
              <Card key={index} className="border-gray-200 hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <client.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{client.title}</h3>
                      <p className="text-sm text-gray-600">{client.subtitle}</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2 text-sm">Key pain points we address:</h4>
                    <ul className="space-y-2">
                      {client.painPoints.map((point, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 mt-2" />
                          <span className="text-gray-700 text-sm">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2 text-sm">Metrics we move:</h4>
                    <p className="text-gray-700 text-sm">{client.metrics}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Core Services
            </h2>
          </div>

          <div className="space-y-12">
            {coreServices.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card key={index} className="border-gray-200 bg-white hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      {/* Left Side - Icon, Number & Title */}
                      <div className="lg:col-span-4">
                        <div className="flex items-start space-x-4 mb-4">
                          <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <IconComponent className="w-8 h-8 text-blue-600" />
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-blue-600 mb-1">{service.number}</div>
                            <h3 className="text-2xl font-bold text-gray-900 leading-tight">
                              {service.title}
                            </h3>
                          </div>
                        </div>
                        <p className="text-gray-700 italic mb-4">{service.tagline}</p>
                        <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
                      </div>

                      {/* Right Side - Details */}
                      <div className="lg:col-span-8 space-y-6">
                        {/* We Help You */}
                        <div className="bg-blue-50 p-5 rounded-lg">
                          <h4 className="font-semibold text-gray-900 mb-3">We Help You:</h4>
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {service.whatWeDeliver.map((item, idx) => (
                              <li key={idx} className="flex items-start space-x-2">
                                <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-1" />
                                <span className="text-gray-700 text-sm">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Ideal For */}
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <h4 className="font-semibold text-gray-900 mb-2">Ideal For:</h4>
                          <p className="text-gray-700 text-sm">{service.idealFor}</p>
                        </div>

                        {/* Business Outcomes */}
                        <div className="border-l-4 border-teal-500 pl-4 py-2 bg-teal-50 rounded-r-lg">
                          <h4 className="font-semibold text-gray-900 mb-3">Business Outcomes:</h4>
                          <ul className="space-y-2">
                            {service.outcomes.map((outcome, idx) => (
                              <li key={idx} className="flex items-start space-x-2">
                                <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                                <span className="text-gray-700 text-sm">{outcome}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* What This Is Worth */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What This Is Worth to Your Clinic
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Analytics is an investment. Here&apos;s what that investment typically unlocks:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {valueProposition.map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md border-2 border-blue-200 hover:border-blue-400 transition-all duration-300">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-700">{value.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-600 italic max-w-3xl mx-auto">
              These are illustrative figures based on typical UAE clinic sizes. Your actual numbers depend on your current baseline. which is exactly what we help you establish in your first consultation.
            </p>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Consulting Process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Initial Consultation',
                description: 'We understand your objectives, current data setup, key metrics, and specific challenges.'
              },
              {
                step: '02',
                title: 'Analysis Planning',
                description: 'We design the right statistical approach for your question. no generic templates.'
              },
              {
                step: '03',
                title: 'Data Analysis',
                description: 'Rigorous analysis with validation checks and clear audit trails.'
              },
              {
                step: '04',
                title: 'Results & Reporting',
                description: 'Insights delivered in plain language, with specific recommendations and next steps.'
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

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-teal-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to See What Your Data Is Telling You?
          </h2>
          <p className="text-lg text-blue-50 mb-4">
            Whether you run an IVF clinic, a polyclinic, a hospital department, or a research programme. if you collect clinical data, there are insights in it that your team isn&apos;t yet acting on.
          </p>
          <p className="text-lg text-blue-50 mb-8">
            Book a free 30-minute consultation. We&apos;ll look at your specific context, identify where the gaps are, and tell you exactly what we&apos;d do about them.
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
