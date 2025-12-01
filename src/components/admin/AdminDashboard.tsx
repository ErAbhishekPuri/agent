import React from 'react';
import { Users, Building2, Phone, Clock, DollarSign, TrendingUp, ArrowUpRight } from 'lucide-react';

export function AdminDashboard() {
  const stats = [
    { 
      label: 'Total Tenants', 
      value: '1,247', 
      change: '+12.3%', 
      icon: Building2,
      color: 'purple'
    },
    { 
      label: 'Active Users', 
      value: '8,956', 
      change: '+8.7%', 
      icon: Users,
      color: 'blue'
    },
    { 
      label: 'Calls Today', 
      value: '24,583', 
      change: '+15.2%', 
      icon: Phone,
      color: 'green'
    },
    { 
      label: 'Total Minutes', 
      value: '89,234', 
      change: '+22.1%', 
      icon: Clock,
      color: 'orange'
    },
    { 
      label: 'MRR', 
      value: '$142,890', 
      change: '+18.5%', 
      icon: DollarSign,
      color: 'green'
    },
    { 
      label: 'Growth Rate', 
      value: '23.4%', 
      change: '+3.2%', 
      icon: TrendingUp,
      color: 'purple'
    },
  ];

  const recentSignups = [
    { id: 1, company: 'TechStartup Inc', email: 'admin@techstartup.com', plan: 'Growth', date: '2 hours ago' },
    { id: 2, company: 'SalesPro LLC', email: 'info@salespro.com', plan: 'Starter', date: '5 hours ago' },
    { id: 3, company: 'MarketForce', email: 'team@marketforce.io', plan: 'Enterprise', date: '1 day ago' },
    { id: 4, company: 'CallCenter Plus', email: 'admin@callcenterplus.com', plan: 'Growth', date: '1 day ago' },
    { id: 5, company: 'LeadGen Pro', email: 'hello@leadgenpro.com', plan: 'Starter', date: '2 days ago' },
  ];

  const topTenants = [
    { company: 'Enterprise Corp', calls: 12543, minutes: 45678, revenue: 999 },
    { company: 'Global Sales Inc', calls: 9876, minutes: 34567, revenue: 999 },
    { company: 'Lead Masters', calls: 8234, minutes: 28901, revenue: 299 },
    { company: 'Call Champions', calls: 7123, minutes: 25678, revenue: 299 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-gray-900 mb-1">Admin Dashboard</h1>
          <p className="text-gray-600">Platform overview and key metrics</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                  </div>
                  <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-green-100 text-green-700">
                    <ArrowUpRight className="w-4 h-4" />
                    <span className="text-sm">{stat.change}</span>
                  </div>
                </div>
                <div className="text-3xl font-semibold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* Recent Signups */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="px-6 py-5 border-b border-gray-200">
              <h2 className="text-gray-900">Recent Signups</h2>
              <p className="text-gray-600 mt-1">New tenants in the last 48 hours</p>
            </div>
            <div className="divide-y divide-gray-100">
              {recentSignups.map((signup) => (
                <div key={signup.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-gray-900">{signup.company}</h3>
                    <span className={`px-2 py-1 rounded-full text-sm ${
                      signup.plan === 'Enterprise' 
                        ? 'bg-purple-100 text-purple-700'
                        : signup.plan === 'Growth'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {signup.plan}
                    </span>
                  </div>
                  <div className="text-gray-600">{signup.email}</div>
                  <div className="text-gray-500 mt-1">{signup.date}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Tenants by Usage */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="px-6 py-5 border-b border-gray-200">
              <h2 className="text-gray-900">Top Tenants by Usage</h2>
              <p className="text-gray-600 mt-1">Highest call volume this month</p>
            </div>
            <div className="divide-y divide-gray-100">
              {topTenants.map((tenant, index) => (
                <div key={index} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-gray-900">{tenant.company}</h3>
                    <span className="text-green-600">${tenant.revenue}/mo</span>
                  </div>
                  <div className="flex items-center gap-6 text-sm">
                    <div className="text-gray-600">
                      <span className="text-gray-900">{tenant.calls.toLocaleString()}</span> calls
                    </div>
                    <div className="text-gray-600">
                      <span className="text-gray-900">{tenant.minutes.toLocaleString()}</span> min
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call Volume Chart Placeholder */}
        <div className="mt-6 bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-gray-900 mb-6">Call Volume (Last 7 Days)</h2>
          <div className="h-64 flex items-end justify-between gap-2">
            {[42, 58, 65, 52, 71, 68, 84].map((height, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div 
                  className="w-full bg-blue-600 rounded-t-lg transition-all hover:bg-blue-700"
                  style={{ height: `${height}%` }}
                />
                <div className="text-gray-600">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
