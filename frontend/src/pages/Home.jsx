import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Heart, Building2, GraduationCap } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { stats } from '../mockData';
import { IVFSuccessEstimator } from '../components/IVFSuccessEstimator';

export const Home = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const coreServices = [
    {
      icon: Heart,
      emoji: "🧬",
      title: "Reproductive & IVF Analytics",
      description: "Specialized statistical support for fertility clinics to improve clinical outcomes, reporting, and decision-making.",
      features: [
        "IVF outcome and cycle analysis",
        "KPI dashboards for clinic and lab performance",
        "Predictive modelling for treatment success",
        "Annual success rate reports (regulatory-ready)"
      ]
    },
    {
      icon: Building2,
      emoji: "🏥",
      title: "Clinical & Healthcare Analytics",
      description: "Advanced analytics to improve patient outcomes, operational efficiency, and data-driven healthcare management.",
      features: [
        "Clinical data audit and quality assessment",
        "Patient outcome analysis and benchmarking",
        "KPI dashboards for departments",
        "Survey and patient satisfaction analysis"
      ]
    },
    {
      icon: GraduationCap,
      emoji: "📊",
      title: "Research & Academic Support",
      description: "End-to-end statistical support for research, thesis, and publication success.",
      features: [
        "Study design and sample size calculation",
        "Data analysis using R, SPSS, STATA, Python",
        "Manuscript statistical review (journal-ready)",
        "Systematic review and meta-analysis (PRISMA)"
      ]
    }
  ];

  const whyChoosePoints = [
    'Specialized expertise in fertility hospitals and healthcare analytics',
    'Strong focus on IVF outcome analysis and clinical data interpretation',
    'Advanced statistical modeling and predictive analytics capabilities',
    'Aligned with regulatory frameworks (DHA, DOH, MOH, NABH, JCI, NARI)',
    'Clear, actionable reporting tailored for clinicians and stakeholders'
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
        <title>StatZen Analytics - Transforming Data into Clinical Insight</title>
        <meta name="description" content="Statzen Analytics, Healthcare data consultancy in Abu Dhabi, UAE. Specialized in IVF clinic analytics, biostatistics, and clinical research data solutions." />
        <link rel="canonical" href="https://statzenanalytics.com/" />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "name": "Statzen Analytics",
              "url": "https://statzenanalytics.com",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Abu Dhabi",
                "addressCountry": "AE"
              },
              "description": "Healthcare data and biostatistics consultancy specializing in IVF clinic analytics in the UAE."
            }
          `}
        </script>
      </Helmet>
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div
            className={`text-center transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Expert Biostatistical Consulting
              <span className="block text-blue-600 mt-2">for IVF, Healthcare & Research</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-4 max-w-3xl mx-auto">
              We provide specialized biostatistical consulting with hands-on experience in 
              fertility hospitals, clinical research, and healthcare analytics.
            </p>
            <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
              Transforming complex data into actionable insights that support clinical decisions, 
              improve patient outcomes, and strengthen research.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/services">
                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-white transition-colors duration-300"
                >
                  Explore Services
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-blue-600 text-blue-600 hover:bg-blue-50 transition-colors duration-300"
                >
                  Get in Touch
                </Button>
              </Link>
            </div>
          </div>

          {/* Highlights Section */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`text-center bg-white p-6 rounded-lg shadow-sm border border-gray-200 transition-all duration-700 delay-${index * 100} ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Short Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Data-Driven Biostatistics & Healthcare Analytics
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            At StatZen Analytics, we transform complex clinical and healthcare data into clear, actionable, and decision-ready insights.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            We support fertility clinics, hospitals, healthcare organizations, and research teams in improving outcomes, ensuring data quality, and aligning with regulatory and accreditation expectations across the UAE and India.
          </p>
        </div>
      </section>

      {/* Core Services Overview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive statistical consulting tailored to fertility clinics, hospitals, 
              research teams, and healthcare organizations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {coreServices.map((service, index) => (
              <Card
                key={index}
                className="hover:shadow-xl transition-shadow duration-300 border-gray-200"
              >
                <CardContent className="p-6">
                  <div className="text-4xl mb-4">{service.emoji}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-sm text-gray-600">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link to="/services">
              <Button
                variant="outline"
                className="border-blue-600 text-blue-600 hover:bg-blue-50 transition-colors duration-300"
              >
                View All Services
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Choose Us
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                We combine statistical expertise with real-world clinical understanding to deliver 
                practical, reliable, and high-impact insights.
              </p>
              <ul className="space-y-4">
                {whyChoosePoints.map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
                alt="Data Analytics Dashboard"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* IVF Success Estimator */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <IVFSuccessEstimator />
        </div>
      </section>

      {/* Who We Work With */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Who We Work With
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {whoWeWorkWith.map((client, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 bg-blue-50 p-6 rounded-lg border border-blue-100 hover:border-blue-300 hover:shadow-md transition-all duration-300"
              >
                <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0" />
                <span className="text-lg font-medium text-gray-900">{client}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Healthcare Data into Insights?
          </h2>
          <p className="text-lg text-blue-100 mb-8">
            Let's discuss how biostatistical expertise can support your clinical, operational, 
            or research goals
          </p>
          <Link to="/contact">
            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center mx-auto space-x-2"
            >
              <span>Schedule a Consultation</span>
              <span className="text-xl">👉</span>
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
