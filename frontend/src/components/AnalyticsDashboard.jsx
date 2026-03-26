import React from 'react';
import { Card, CardContent } from './ui/card';
import { TrendingUp, Users, Calendar, Activity } from 'lucide-react';

export const AnalyticsDashboard = () => {
  // Dummy realistic data
  const kpiData = [
    { icon: TrendingUp, label: "IVF Success Rate", value: "42.3%", trend: "+3.2%", trendUp: true },
    { icon: Users, label: "Total Patients", value: "1,247", trend: "+128", trendUp: true },
    { icon: Calendar, label: "Average Age", value: "34.2", trend: "-0.5", trendUp: false },
    { icon: Activity, label: "Treatment Cycles", value: "2,891", trend: "+245", trendUp: true }
  ];

  const successRateTrend = [
    { month: 'Jan', rate: 38 },
    { month: 'Feb', rate: 39 },
    { month: 'Mar', rate: 41 },
    { month: 'Apr', rate: 40 },
    { month: 'May', rate: 42 },
    { month: 'Jun', rate: 42.3 }
  ];

  const ageGroups = [
    { age: '<30', rate: 52 },
    { age: '30-34', rate: 45 },
    { age: '35-39', rate: 38 },
    { age: '40-44', rate: 28 },
    { age: '45+', rate: 15 }
  ];

  const outcomes = [
    { label: 'Success', value: 42.3, color: '#10b981' },
    { label: 'Failure', value: 41.2, color: '#ef4444' },
    { label: 'Ongoing', value: 16.5, color: '#3b82f6' }
  ];

  const patientSegments = [
    { category: 'Low Risk', count: 487, percentage: 39 },
    { category: 'Moderate Risk', count: 536, percentage: 43 },
    { category: 'High Risk', count: 224, percentage: 18 }
  ];

  return (
    <div className="bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-xl">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Healthcare Analytics Dashboard</h3>
        
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpiData.map((kpi, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <kpi.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <span className={`text-sm font-semibold ${kpi.trendUp ? 'text-green-600' : 'text-orange-600'}`}>
                    {kpi.trend}
                  </span>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{kpi.value}</div>
                <div className="text-sm text-gray-600">{kpi.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Success Rate Trend */}
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <h4 className="font-semibold text-gray-900 mb-4">Success Rate Trend (6 Months)</h4>
              <div className="h-48 flex items-end justify-between space-x-2">
                {successRateTrend.map((data, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center group">
                    <div 
                      className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t hover:from-blue-700 hover:to-blue-500 transition-all duration-300 cursor-pointer relative"
                      style={{ height: `${(data.rate / 50) * 100}%` }}
                    >
                      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs py-1 px-2 rounded">
                        {data.rate}%
                      </div>
                    </div>
                    <div className="text-xs text-gray-600 mt-2">{data.month}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Age Group Success Rates */}
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <h4 className="font-semibold text-gray-900 mb-4">Success Rate by Age Group</h4>
              <div className="space-y-3">
                {ageGroups.map((group, index) => (
                  <div key={index} className="group">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-gray-700">{group.age} years</span>
                      <span className="text-sm font-semibold text-gray-900">{group.rate}%</span>
                    </div>
                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-teal-500 to-teal-600 rounded-full transition-all duration-500 group-hover:from-teal-600 group-hover:to-teal-700"
                        style={{ width: `${group.rate}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Treatment Outcomes Pie Chart */}
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <h4 className="font-semibold text-gray-900 mb-4">Treatment Outcomes</h4>
              <div className="flex items-center justify-center">
                <div className="relative w-48 h-48">
                  {/* Pie chart simulation */}
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="20"
                      strokeDasharray={`${outcomes[0].value * 2.51} 251`}
                      className="transition-all duration-300 hover:stroke-opacity-80 cursor-pointer"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#ef4444"
                      strokeWidth="20"
                      strokeDasharray={`${outcomes[1].value * 2.51} 251`}
                      strokeDashoffset={`-${outcomes[0].value * 2.51}`}
                      className="transition-all duration-300 hover:stroke-opacity-80 cursor-pointer"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="20"
                      strokeDasharray={`${outcomes[2].value * 2.51} 251`}
                      strokeDashoffset={`-${(outcomes[0].value + outcomes[1].value) * 2.51}`}
                      className="transition-all duration-300 hover:stroke-opacity-80 cursor-pointer"
                    />
                  </svg>
                </div>
                <div className="ml-8 space-y-2">
                  {outcomes.map((outcome, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: outcome.color }}></div>
                      <span className="text-sm text-gray-700">{outcome.label}: {outcome.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Patient Segmentation */}
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <h4 className="font-semibold text-gray-900 mb-4">Patient Segmentation by Risk</h4>
              <div className="space-y-4">
                {patientSegments.map((segment, index) => (
                  <div key={index} className="group">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">{segment.category}</span>
                      <span className="text-sm text-gray-600">{segment.count} patients ({segment.percentage}%)</span>
                    </div>
                    <div className="h-10 bg-gray-200 rounded-lg overflow-hidden relative">
                      <div 
                        className={`h-full rounded-lg transition-all duration-500 flex items-center justify-end pr-3 ${
                          index === 0 ? 'bg-gradient-to-r from-green-400 to-green-500 group-hover:from-green-500 group-hover:to-green-600' :
                          index === 1 ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 group-hover:from-yellow-500 group-hover:to-yellow-600' :
                          'bg-gradient-to-r from-red-400 to-red-500 group-hover:from-red-500 group-hover:to-red-600'
                        }`}
                        style={{ width: `${segment.percentage}%` }}
                      >
                        <span className="text-white text-sm font-semibold">{segment.percentage}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500 italic">
            This dashboard uses simulated data for demonstration purposes.
          </p>
        </div>
      </div>
    </div>
  );
};
