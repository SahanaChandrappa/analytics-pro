import React from 'react';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2, Award, Target, Briefcase, Eye, Code, User } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';

export const About = () => {
  const stats = [
    { number: "3+", label: "Years Experience in fertility hospital analytics, clinical data analysis, and healthcare research" },
    { number: "Clinical", label: "Project Experience across IVF treatments, hospital data, oncology datasets, and patient-level analysis" },
    { number: "Specialized", label: "Expertise in reproductive health, clinical analytics, and research methodology" },
    { number: "Advanced", label: "Analytics for outcome analysis, predictive modeling, reporting, and optimization" }
  ];

  const expertise = [
    'Biostatistics in reproductive medicine and fertility research',
    'IVF outcome analysis and performance evaluation',
    'Clinical, hospital, and observational data analysis',
    'Questionnaire and survey data analysis',
    'Oncology data analysis (including survival analysis)',
    'Data quality assurance and regulatory compliance',
    'Advanced statistical modeling and predictive analytics',
    'Dashboard development and healthcare reporting'
  ];

  const backgroundPoints = [
    'Analyzing treatment outcomes and patient-level data',
    'Supporting clinical and operational decision-making',
    'Conducting survey and questionnaire data analysis',
    'Working with oncology and clinical datasets',
    'Improving reporting systems and dashboards',
    'Contributing to research studies and quality improvement initiatives'
  ];

  const values = [
    {
      icon: Target,
      title: 'Precision',
      description: 'Applying rigorous statistical methods to ensure accuracy, reliability, and clarity'
    },
    {
      icon: Briefcase,
      title: 'Clinical Understanding',
      description: 'Leveraging real-world experience in fertility clinics and healthcare settings'
    },
    {
      icon: Eye,
      title: 'Clarity',
      description: 'Presenting insights in a simple, actionable format for clinicians and stakeholders'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Maintaining high standards across all stages of analysis and consulting'
    }
  ];

  const teamMembers = [
    {
      name: "Sahana Chandrappa",
      title: "Biostatistician – Reproductive & IVF Clinical Research Analytics",
      description: "Specializing in reproductive health and fertility research, with extensive clinical research experience working with IVF data and research teams in fertility hospital settings.",
      focus: [
        "IVF outcome analysis and prediction",
        "Clinical research in reproductive medicine",
        "Treatment effectiveness evaluation",
        "Clinical data interpretation and research methodology"
      ],
      bio: "With strong expertise in clinical research and hands-on experience working with IVF data in research teams, she translates complex statistical findings into actionable insights that support clinicians and researchers in improving success rates, advancing fertility research, and optimizing patient outcomes."
    },
    {
      name: "Naveenkumar R",
      title: "Biostatistician – Clinical & Research Analytics",
      description: "Experienced in healthcare data analysis across hospitals, oncology datasets, and academic research.",
      focus: [
        "Questionnaire and survey data analysis",
        "Oncology and clinical data analysis",
        "Thesis and research methodology support",
        "Statistical modeling and interpretation"
      ],
      bio: "He works closely with healthcare professionals and researchers to ensure data is analyzed accurately and insights are presented clearly for decision-making and publication."
    }
  ];

  const tools = [
    { category: "Statistical Software", icon: "📊", items: ["R", "SPSS", "SAS"] },
    { category: "Programming", icon: "💻", items: ["Python", "SQL"] },
    { category: "BI & Visualization", icon: "📈", items: ["Qlik Sense", "Other BI Tools"] },
    { category: "Data Management", icon: "📋", items: ["Excel", "Databases"] }
  ];

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>About Us - StatZen Analytics</title>
        <link rel="canonical" href="https://statzenanalytics.com/about" />
      </Helmet>
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About Us
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-4">
              We are biostatisticians specializing in healthcare analytics, with expertise spanning 
              reproductive medicine, clinical data analysis, and research methodology.
            </p>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              With hands-on experience in fertility hospitals, clinical research, and healthcare data 
              projects, we support healthcare professionals and research teams in transforming complex 
              data into meaningful insights that drive better decision-making and improved patient outcomes.
            </p>
          </div>

          {/* Key Highlights */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Key Highlights</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-700">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                To provide reliable and high-quality biostatistical consulting that enables healthcare 
                professionals and researchers to make confident, data-driven decisions.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                We aim to bridge the gap between complex statistical analysis and practical clinical 
                application, ensuring that insights are scientifically sound, actionable, and aligned 
                with real-world healthcare needs.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
                alt="Data Analytics and Statistics"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Background Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
            Our Background
          </h2>
          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Through our experience working in fertility clinics, hospitals, and research environments, 
              we have developed a strong understanding of the challenges across reproductive medicine 
              and broader healthcare analytics.
            </p>
            <p className="text-lg text-gray-700 mb-4">Our work has involved:</p>
            <ul className="space-y-3 mb-6">
              {backgroundPoints.map((point, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-blue-600 flex-shrink-0 mt-2" />
                  <span className="text-gray-700">{point}</span>
                </li>
              ))}
            </ul>
            <p className="text-lg text-gray-700 leading-relaxed">
              This combined experience allows us to approach each project with both statistical 
              expertise and practical clinical awareness.
            </p>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Areas of Expertise
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {expertise.map((item, index) => (
              <div
                key={index}
                className="flex items-start space-x-4 bg-gray-50 p-6 rounded-lg hover:shadow-md transition-shadow duration-300"
              >
                <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <span className="text-gray-700 leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Approach
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We follow a structured and practical approach to every project
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="border-gray-200 hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Specialized Focus */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Our Expertise in Healthcare & Reproductive Analytics
          </h2>
          <p className="text-lg text-blue-100 leading-relaxed mb-4">
            Our experience working directly with fertility clinics, hospitals, and research teams 
            gives us a strong understanding of:
          </p>
          <ul className="text-lg text-blue-100 space-y-2 mb-6">
            <li>• IVF data and clinical workflows</li>
            <li>• Patient-centered and hospital datasets</li>
            <li>• Research design and statistical challenges</li>
          </ul>
          <p className="text-lg text-blue-100 leading-relaxed mb-4">
            We focus on translating complex statistical findings into insights that are meaningful 
            and useful for clinicians, researchers, and decision-makers.
          </p>
          <p className="text-lg text-blue-100 leading-relaxed">
            This combination of domain expertise and analytical skills allows us to deliver practical, 
            high-impact solutions tailored to healthcare and research needs.
          </p>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet the Team
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A collaborative team of biostatisticians bringing together expertise in reproductive 
              health, clinical data analytics, and research methodology
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-8 max-w-6xl mx-auto">
            {teamMembers.map((member, index) => (
              <Card key={index} className="border-gray-200 hover:shadow-lg transition-shadow duration-300 w-full lg:w-[calc(50%-1rem)] max-w-lg">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    {member.name === "Sahana Chandrappa" ? (
                      <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-blue-100">
                        <img 
                          src="/sahana-photo.jpg" 
                          alt="Sahana Chandrappa" 
                          className="w-full h-full object-cover"
                          style={{ objectPosition: 'center center' }}
                        />
                      </div>
                    ) : member.name === "Naveenkumar R" ? (
                      <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-blue-100">
                        <img 
                          src="/naveen-photo.jpg" 
                          alt="Naveenkumar R" 
                          className="w-full h-full object-cover"
                          style={{ objectPosition: 'center center' }}
                        />
                      </div>
                    ) : (
                      <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <User className="w-10 h-10 text-blue-600" />
                      </div>
                    )}
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {member.name}
                    </h3>
                    <p className="text-blue-600 font-semibold mb-4">
                      {member.title}
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      {member.description}
                    </p>
                  </div>

                  <div className="bg-blue-50 p-6 rounded-lg mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Focused on:</h4>
                    <ul className="space-y-2">
                      {member.focus.map((item, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 mt-2" />
                          <span className="text-gray-700 text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="text-gray-600 leading-relaxed italic">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Combined Strength */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
            Our Combined Strength
          </h2>
          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
            <p className="text-lg text-gray-700 leading-relaxed text-center">
              By combining expertise in reproductive analytics and broader healthcare data analysis, 
              we offer both specialized domain knowledge and versatile analytical capabilities.
              <br/><br/>
              This allows us to support a wide range of clients — from fertility clinics to hospitals 
              and academic researchers — while maintaining depth, accuracy, and practical relevance 
              in every project.
            </p>
          </div>
        </div>
      </section>

      {/* Tools & Technologies */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Code className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tools & Technologies
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Proficient in industry-standard tools for statistical analysis, data management, and visualization
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {tools.map((toolGroup, index) => (
              <Card key={index} className="border-gray-200 hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <span className="text-2xl">{toolGroup.icon}</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-4">{toolGroup.category}</h3>
                  <ul className="space-y-2">
                    {toolGroup.items.map((item, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <div className="w-2 h-2 rounded-full bg-blue-600" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-12 text-center">
            <p className="text-gray-600 max-w-3xl mx-auto">
              We have experience across complete data workflows — from data collection and cleaning 
              to advanced statistical modeling, visualization, and reporting in healthcare and clinical 
              research environments.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
