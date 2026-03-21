import React from 'react';
import { Card, CardContent } from '../components/ui/card';
import { CheckCircle2, Users } from 'lucide-react';
import { services } from '../mockData';
import * as Icons from 'lucide-react';
import { Link } from 'react-router-dom';

export const Services = () => {
  const getIcon = (iconName) => {
    const Icon = Icons[iconName];
    return Icon ? <Icon className="w-8 h-8" /> : null;
  };

  const whoIWorkWith = [
    'Fertility clinics and IVF centers',
    'Healthcare startups and providers',
    'Clinical research teams',
    'Academic researchers'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Services
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-4">
              Comprehensive biostatistical and healthcare analytics consulting tailored for 
              fertility clinics, research teams, and healthcare organizations.
            </p>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              I provide practical, data-driven solutions to support clinical decision-making, 
              research outcomes, and operational performance.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-12">
            {services.map((service, index) => (
              <Card
                key={service.id}
                className="hover:shadow-xl transition-shadow duration-300 border-gray-200"
              >
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Icon and Title */}
                    <div className="lg:col-span-4">
                      <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                        {getIcon(service.icon)}
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    {/* What this helps with & Key Features */}
                    <div className="lg:col-span-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* What this helps with */}
                        <div className="bg-blue-50 p-6 rounded-lg">
                          <h4 className="font-semibold text-gray-900 mb-4">What this helps with:</h4>
                          <ul className="space-y-2">
                            {service.helpsWidth?.map((help, idx) => (
                              <li key={idx} className="flex items-start space-x-2">
                                <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                                <span className="text-gray-700 text-sm">{help}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Key Features */}
                        <div className="bg-gray-50 p-6 rounded-lg">
                          <h4 className="font-semibold text-gray-900 mb-4">Key Features:</h4>
                          <ul className="space-y-2">
                            {service.features.map((feature, idx) => (
                              <li key={idx} className="flex items-start space-x-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 mt-2" />
                                <span className="text-gray-700 text-sm">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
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
              A structured and collaborative approach to deliver reliable and actionable results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Initial Consultation',
                description: 'Understanding your objectives, data, and project requirements'
              },
              {
                step: '02',
                title: 'Analysis Planning',
                description: 'Designing the appropriate statistical approach and methodology'
              },
              {
                step: '03',
                title: 'Data Analysis',
                description: 'Performing rigorous analysis with quality checks and validation'
              },
              {
                step: '04',
                title: 'Results & Reporting',
                description: 'Delivering clear insights, visualizations, and actionable recommendations'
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
                {/* Arrow connector - hide on last item and on mobile */}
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

      {/* Who I Work With */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Who I Work With
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {whoIWorkWith.map((client, index) => (
              <div
                key={index}
                className="bg-blue-50 p-6 rounded-lg border border-blue-100 hover:border-blue-300 transition-colors duration-300"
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
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Need Support with Healthcare Data or Research Analysis?
          </h2>
          <p className="text-lg text-blue-100 mb-8">
            Let's discuss how biostatistical expertise and data-driven insights can support 
            your clinical or research goals
          </p>
          <Link to="/contact">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300">
              Get in Touch
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
