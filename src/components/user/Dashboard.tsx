import React from 'react';
import { Users, Phone, TrendingUp, Clock, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export function Dashboard() {
  const stats = [
    { 
      label: 'Total Leads', 
      value: '2,543', 
      change: '+12.5%', 
      trend: 'up',
      icon: Users,
      color: 'blue'
    },
    { 
      label: 'Calls Today', 
      value: '147', 
      change: '+8.2%', 
      trend: 'up',
      icon: Phone,
      color: 'green'
    },
    { 
      label: 'Interested Leads', 
      value: '89', 
      change: '+15.3%', 
      trend: 'up',
      icon: TrendingUp,
      color: 'purple'
    },
    { 
      label: 'Pending Leads', 
      value: '312', 
      change: '-5.4%', 
      trend: 'down',
      icon: Clock,
      color: 'orange'
    },
  ];

  const recentCalls = [
    { id: 1, lead: 'Sarah Johnson', phone: '+1 (555) 123-4567', time: '2 min ago', duration: '3:24', outcome: 'Interested', score: 8.5 },
    { id: 2, lead: 'Michael Chen', phone: '+1 (555) 234-5678', time: '15 min ago', duration: '2:15', outcome: 'Not Interested', score: 2.1 },
    { id: 3, lead: 'Emily Rodriguez', phone: '+1 (555) 345-6789', time: '32 min ago', duration: '5:42', outcome: 'Callback Requested', score: 7.8 },
    { id: 4, lead: 'David Park', phone: '+1 (555) 456-7890', time: '1 hour ago', duration: '4:18', outcome: 'Interested', score: 9.2 },
    { id: 5, lead: 'Jessica Williams', phone: '+1 (555) 567-8901', time: '2 hours ago', duration: '1:56', outcome: 'Voicemail', score: 5.5 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-gray-900 mb-1">Welcome back, Alex 👋</h1>
          <p className="text-gray-600">Here's what's happening with your campaigns today</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                  </div>
                  <div className={`flex items-center gap-1 px-2 py-1 rounded-full ${
                    stat.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {stat.trend === 'up' ? (
                      <ArrowUpRight className="w-4 h-4" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4" />
                    )}
                    <span className="text-sm">{stat.change}</span>
                  </div>
                </div>
                <div className="text-3xl font-semibold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Recent Call Activity */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="px-6 py-5 border-b border-gray-200">
            <h2 className="text-gray-900">Recent Call Activity</h2>
            <p className="text-gray-600 mt-1">Latest calls from your active campaigns</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left px-6 py-4 text-gray-700">Lead Name</th>
                  <th className="text-left px-6 py-4 text-gray-700">Phone</th>
                  <th className="text-left px-6 py-4 text-gray-700">Time</th>
                  <th className="text-left px-6 py-4 text-gray-700">Duration</th>
                  <th className="text-left px-6 py-4 text-gray-700">Outcome</th>
                  <th className="text-left px-6 py-4 text-gray-700">Interest Score</th>
                </tr>
              </thead>
              <tbody>
                {recentCalls.map((call) => (
                  <tr key={call.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer">
                    <td className="px-6 py-4 text-gray-900">{call.lead}</td>
                    <td className="px-6 py-4 text-gray-600">{call.phone}</td>
                    <td className="px-6 py-4 text-gray-600">{call.time}</td>
                    <td className="px-6 py-4 text-gray-600">{call.duration}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 rounded-full ${
                        call.outcome === 'Interested' 
                          ? 'bg-green-100 text-green-700' 
                          : call.outcome === 'Not Interested'
                          ? 'bg-red-100 text-red-700'
                          : call.outcome === 'Callback Requested'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {call.outcome}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-full max-w-[100px] bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              call.score >= 7 ? 'bg-green-500' : call.score >= 5 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${call.score * 10}%` }}
                          />
                        </div>
                        <span className="text-gray-900 min-w-[30px]">{call.score}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
