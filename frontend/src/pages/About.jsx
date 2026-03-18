import React from 'react';
import { CheckCircle2, Award, Users, Target, Briefcase } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { consultantInfo, stats } from '../mockData';

export const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Precision',
      description: 'Rigorous statistical methods ensuring accuracy and reliability in every analysis'
    },
    {
      icon: Briefcase,
      title: 'Experience',
      description: 'Hands-on biostatistics experience in fertility hospital clinical settings'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Commitment to the highest standards in statistical consulting and research support'
    }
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
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Biostatistician specializing in IVF research and fertility outcomes analysis, 
              with 3+ years of experience in leading fertility hospitals
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-sm md:text-base text-gray-600">{stat.label}</div>
              </div>
            ))}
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
                {consultantInfo.mission}
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                {consultantInfo.approach}
              </p>
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-3">Background</h3>
                <p className="text-gray-700 leading-relaxed">
                  {consultantInfo.background}
                </p>
              </div>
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

      {/* Expertise Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Areas of Expertise
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {consultantInfo.experience}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {consultantInfo.expertise.map((item, index) => (
              <div
                key={index}
                className="flex items-start space-x-4 bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <span className="text-gray-700 leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              My Approach
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide my work and relationships with clients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="border-gray-200 hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Research Focus */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Specialized in Fertility Biostatistics
          </h2>
          <p className="text-lg text-blue-100 leading-relaxed">
            My experience working directly in fertility hospital settings provides unique insights into 
            the challenges of IVF research and clinical outcome analysis. I understand the nuances of 
            reproductive medicine data, regulatory requirements, and the importance of translating 
            statistical findings into practical clinical applications. This specialized knowledge, 
            combined with rigorous analytical methods, allows me to provide exceptional value to 
            fertility clinics and researchers.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
