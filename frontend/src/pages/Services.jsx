import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Card, CardContent } from '../components/ui/card';
import { CheckCircle2, Users, Heart, Building2, GraduationCap, Hospital, Microscope, TrendingUp, Activity, Brain, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Services = () => {
  const coreServices = [
    {
      title: "Reproductive & IVF Analytics",
      icon: Heart,
      emoji: "🧬",
      tagline: "For IVF clinics and fertility centres that want to know exactly what's driving — and limiting — their outcomes.",
      whatWeDeliver: [
        "Cycle-level outcome analysis: clinical pregnancy rate, live birth rate, cancellation rate by protocol and patient profile",
        "Patient journey analytics: where and why patients drop out between cycles, and what it costs",
        "Consultation-to-treatment conversion tracking",
        "KPI dashboards for clinic and embryology lab performance",
        "Predictive modelling for individualised treatment success probability",
        "Annual success rate reports — patient-facing and regulatory-ready for DHA, DOH, and MOH",
        "International benchmarking against ESHRE and ISAR standards"
      ],
      impact: "A clinic running 200 cycles per year with a 10% cancellation rate is losing approximately 20 cycles annually. Understanding the root cause — and addressing it — directly recovers revenue and improves outcomes. That's what this service is built to do."
    },
    {
      title: "Clinical & Healthcare Analytics",
      icon: Building2,
      emoji: "🏥",
      tagline: "For hospitals, specialty clinics, and polyclinics that want visibility into performance — not just data.",
      whatWeDeliver: [
        "Clinical data audit and quality assessment",
        "Patient outcome analysis and benchmarking by department or condition",
        "OPD wait time and patient flow analysis",
        "KPI dashboards for departments and senior management",
        "Survey and patient satisfaction data analysis",
        "Survival analysis using Kaplan-Meier and Cox regression models",
        "Readmission rate and length-of-stay analysis",
        "DHA, DOH, MOH, and JCI compliance support"
      ],
      impact: "Most clinics know they have performance gaps. Fewer know exactly where revenue is leaking, which departments are underperforming, or what's dragging patient satisfaction scores down. We find it, quantify it, and give your team something to act on."
    },
    {
      title: "Outcome Optimization",
      icon: TrendingUp,
      emoji: "📈",
      tagline: "When you know something isn't working but can't pinpoint why — this is where we start.",
      whatWeDeliver: [
        "Drop-out and patient retention rate analysis",
        "Cycle and procedure cancellation root cause analysis",
        "Treatment effectiveness evaluation by patient segment, protocol, or provider",
        "Performance benchmarking against internal targets and international standards",
        "Quality improvement strategy with measurable, time-bound targets",
        "Identification of high-impact, low-effort improvement opportunities"
      ],
      impact: "The clinics that improve fastest aren't the ones with the best instincts — they're the ones that know exactly which variables to change and can measure the result. Outcome Optimization gives you that precision."
    },
    {
      title: "Performance Monitoring & Dashboards",
      icon: Activity,
      emoji: "📊",
      tagline: "Real-time visibility into the numbers that matter, so decisions don't wait for end-of-month reports.",
      whatWeDeliver: [
        "KPI dashboard design and development — clinic, lab, or department level",
        "Trend and time-series analysis to catch issues before they compound",
        "Continuous monitoring systems for clinical and operational metrics",
        "Conversion rate tracking: enquiry → consultation → treatment → repeat",
        "Revenue impact reporting — connecting operational metrics to financial outcomes",
        "Actionable reporting formats designed for clinical and management audiences"
      ],
      impact: "The gap between a metric and a decision is context. Our dashboards don't just show numbers — they show what the numbers mean and what to do about them."
    },
    {
      title: "Predictive Modelling & Advanced Analytics",
      icon: Brain,
      emoji: "🧠",
      tagline: "For clinics and research teams ready to move from reactive to proactive decision-making.",
      whatWeDeliver: [
        "Predictive model development for treatment success probability",
        "Patient risk stratification by clinical profile",
        "Machine learning applications for pattern detection in clinical data",
        "Data-driven forecasting for operational and clinical planning",
        "High-risk patient identification to enable early intervention",
        "Model validation and interpretation for clinical use"
      ],
      impact: "Knowing that a patient has a lower probability of success before the cycle starts changes the clinical conversation — and improves outcomes. Predictive analytics puts that information in the right hands at the right time."
    },
    {
      title: "Research & Academic Support",
      icon: GraduationCap,
      emoji: "📚",
      tagline: "For clinicians, postgraduate students, and institutions that need statistically sound research — not just analysis.",
      whatWeDeliver: [
        "Study design and sample size calculation",
        "Data analysis using R, SPSS, STATA, and Python",
        "Systematic review and meta-analysis (PRISMA framework)",
        "Manuscript statistical review for journal submission",
        "Results interpretation in clear, non-technical language",
        "Survey design and questionnaire data analysis",
        "Investor-ready data narratives for healthcare startups"
      ],
      impact: "Peer reviewers reject papers for statistical reasons more often than for clinical ones. We close that gap — so your research reaches the audience it deserves."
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
      description: "A 5% reduction in cycle cancellation rate in a 200-cycle clinic recovers 10 cycles — and their associated revenue — per year."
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
              We work with fertility clinics, hospitals, specialty clinics, polyclinics, and research teams across the UAE — aligned with DHA, DOH, MOH, JCI, and international healthcare frameworks.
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
                      <p className="text-gray-700 italic mt-4">{service.tagline}</p>
                    </div>

                    {/* Right Side - Details */}
                    <div className="lg:col-span-8 space-y-6">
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

                      {/* Impact */}
                      <div className="border-l-4 border-teal-500 pl-4 py-2 bg-gray-50 rounded-r-lg">
                        <h4 className="font-semibold text-gray-900 mb-2">The impact:</h4>
                        <p className="text-gray-700 text-sm">{service.impact}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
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
              These are illustrative figures based on typical UAE clinic sizes. Your actual numbers depend on your current baseline — which is exactly what we help you establish in your first consultation.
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
                description: 'We design the right statistical approach for your question — no generic templates.'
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
            Whether you run an IVF clinic, a polyclinic, a hospital department, or a research programme — if you collect clinical data, there are insights in it that your team isn&apos;t yet acting on.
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
