import React from 'react';
import { CheckCircle2, Award, Target, Briefcase, Eye, Code } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';

export const About = () => {
  const stats = [
    { number: "3+", label: "Years Experience in fertility hospital analytics and clinical data analysis" },
    { number: "Clinical", label: "Project Experience across IVF treatments and patient-level data" },
    { number: "Specialized", label: "Expertise in reproductive health and fertility research" },
    { number: "Advanced", label: "Analytics for outcome analysis, reporting, and optimization" }
  ];

  const expertise = [
    'Biostatistics in reproductive medicine and fertility research',
    'IVF outcome analysis and performance evaluation',
    'Clinical and observational data analysis',
    'Data quality assurance and regulatory compliance',
    'Advanced statistical modeling and predictive analytics',
    'Dashboard and reporting support for healthcare data'
  ];

  const backgroundPoints = [
    'analyzing treatment outcomes',
    'supporting clinical decision-making',
    'improving reporting systems',
    'contributing to quality improvement initiatives'
  ];

  const values = [
    {
      icon: Target,
      title: 'Precision',
      description: 'Applying rigorous statistical methods to ensure accuracy, reliability, and clarity in results'
    },
    {
      icon: Briefcase,
      title: 'Clinical Understanding',
      description: 'Leveraging real-world experience in fertility hospital settings to align analysis with practical needs'
    },
    {
      icon: Eye,
      title: 'Clarity',
      description: 'Presenting insights in a simple and actionable way for clinicians and stakeholders'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Maintaining high standards in every stage of analysis and consulting'
    }
  ];

  const tools = [
    'R',
    'Python',
    'SQL',
    'Excel',
    'SPSS',
    'Qlik Sense / BI tools',
    'SAS'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About Me
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-4">
              Biostatistician specializing in IVF research and fertility outcomes analysis, 
              with over 3 years of hands-on experience working in fertility hospital settings.
            </p>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              I support healthcare professionals and research teams in transforming complex clinical 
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
                My Mission
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                To provide reliable and high-quality statistical consulting that enables healthcare 
                professionals and researchers to make confident, data-driven decisions.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                I aim to bridge the gap between complex statistical analysis and practical clinical 
                application, ensuring that insights are both scientifically sound and actionable in 
                real-world settings.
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
            Background
          </h2>
          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Through my experience working in fertility clinics, I have developed a strong 
              understanding of the unique challenges in reproductive medicine.
            </p>
            <p className="text-lg text-gray-700 mb-4">My work has involved:</p>
            <ul className="space-y-3 mb-6">
              {backgroundPoints.map((point, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-blue-600 flex-shrink-0 mt-2" />
                  <span className="text-gray-700">{point}</span>
                </li>
              ))}
            </ul>
            <p className="text-lg text-gray-700 leading-relaxed">
              This experience allows me to approach each project with both statistical expertise 
              and practical clinical awareness.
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

      {/* My Approach Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              My Approach
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              I follow a structured and practical approach to every project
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
            Specialized in Fertility Biostatistics
          </h2>
          <p className="text-lg text-blue-100 leading-relaxed mb-4">
            My experience working directly in fertility hospital environments gives me a strong 
            understanding of IVF data, clinical workflows, and research challenges.
          </p>
          <p className="text-lg text-blue-100 leading-relaxed mb-4">
            I focus on translating complex statistical findings into insights that are meaningful 
            and useful for clinicians, researchers, and decision-makers.
          </p>
          <p className="text-lg text-blue-100 leading-relaxed">
            This combination of domain expertise and analytical skills allows me to deliver practical, 
            high-impact solutions tailored to fertility and healthcare analytics.
          </p>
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
            {/* Statistical Software */}
            <Card className="border-gray-200 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">📊</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-4">Statistical Software</h3>
                <ul className="space-y-2">
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-blue-600" />
                    <span className="text-gray-700">R</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-blue-600" />
                    <span className="text-gray-700">SPSS</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-blue-600" />
                    <span className="text-gray-700">SAS</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Programming */}
            <Card className="border-gray-200 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">💻</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-4">Programming</h3>
                <ul className="space-y-2">
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-green-600" />
                    <span className="text-gray-700">Python</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-green-600" />
                    <span className="text-gray-700">SQL</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Business Intelligence */}
            <Card className="border-gray-200 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">📈</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-4">BI & Visualization</h3>
                <ul className="space-y-2">
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-purple-600" />
                    <span className="text-gray-700">Qlik Sense</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-purple-600" />
                    <span className="text-gray-700">BI Tools</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Data Management */}
            <Card className="border-gray-200 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">📋</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-4">Data Management</h3>
                <ul className="space-y-2">
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-orange-600" />
                    <span className="text-gray-700">Excel</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-orange-600" />
                    <span className="text-gray-700">Databases</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Additional Info */}
          <div className="mt-12 text-center">
            <p className="text-gray-600 max-w-3xl mx-auto">
              Experience with comprehensive data workflows from collection and cleaning to advanced statistical 
              modeling, visualization, and reporting for healthcare and clinical research environments
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
