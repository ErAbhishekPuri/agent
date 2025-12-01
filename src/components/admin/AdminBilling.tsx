import React from 'react';
import { DollarSign, TrendingUp, Users, CreditCard, Plus, Edit } from 'lucide-react';

export function AdminBilling() {
  const revenueStats = [
    { label: 'MRR', value: '$142,890', change: '+18.5%', icon: DollarSign, color: 'green' },
    { label: 'ARR', value: '$1.71M', change: '+22.3%', icon: TrendingUp, color: 'purple' },
    { label: 'Paying Customers', value: '1,247', change: '+12.3%', icon: Users, color: 'blue' },
    { label: 'Avg Revenue/Customer', value: '$115', change: '+5.2%', icon: CreditCard, color: 'orange' },
  ];

  const subscriptions = [
    { tenant: 'Enterprise Corp', plan: 'Enterprise', amount: 999, status: 'Active', nextBilling: '2024-12-10' },
    { tenant: 'TechStartup Inc', plan: 'Growth', amount: 299, status: 'Active', nextBilling: '2024-12-15' },
    { tenant: 'SalesPro LLC', plan: 'Starter', amount: 99, status: 'Active', nextBilling: '2024-12-22' },
    { tenant: 'Global Sales Inc', plan: 'Enterprise', amount: 999, status: 'Active', nextBilling: '2024-12-05' },
    { tenant: 'Call Champions', plan: 'Growth', amount: 299, status: 'Trial', nextBilling: '2024-12-01' },
    { tenant: 'LeadGen Pro', plan: 'Starter', amount: 99, status: 'Past Due', nextBilling: '2024-11-20' },
  ];

  const planBreakdown = [
    { plan: 'Starter', customers: 523, revenue: 51777, percentage: 36 },
    { plan: 'Growth', customers: 612, revenue: 182988, percentage: 49 },
    { plan: 'Enterprise', customers: 112, revenue: 111888, percentage: 15 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-gray-900 mb-1">Billing Controls</h1>
          <p className="text-gray-600">Revenue management and subscription controls</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Revenue Stats */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          {revenueStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 text-${stat.color}-600`} />
                  </div>
                </div>
                <div className="text-3xl text-gray-900 mb-1">{stat.value}</div>
                <div className="flex items-center justify-between">
                  <div className="text-gray-600">{stat.label}</div>
                  <div className="text-green-600">{stat.change}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Plan Distribution */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-8">
          <h2 className="text-gray-900 mb-6">Plan Distribution</h2>
          <div className="grid grid-cols-3 gap-6">
            {planBreakdown.map((item) => (
              <div key={item.plan} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-gray-900">{item.plan}</h3>
                  <span className="text-gray-600">{item.percentage}%</span>
                </div>
                <div className="mb-3">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-purple-600 h-2 rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-gray-600">
                    Customers: <span className="text-gray-900">{item.customers}</span>
                  </div>
                  <div className="text-gray-600">
                    Revenue: <span className="text-gray-900">${item.revenue.toLocaleString()}/mo</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Plan Configuration */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-8">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <div>
              <h2 className="text-gray-900">Plan Configuration</h2>
              <p className="text-gray-600 mt-1">Manage pricing and features</p>
            </div>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add Plan
            </button>
          </div>
          <div className="divide-y divide-gray-100">
            {['Starter - $99/mo', 'Growth - $299/mo', 'Enterprise - $999/mo'].map((plan, index) => (
              <div key={index} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50">
                <div className="text-gray-900">{plan}</div>
                <button className="text-purple-600 hover:text-purple-700 flex items-center gap-2">
                  <Edit className="w-4 h-4" />
                  Edit
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Active Subscriptions */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-8">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-gray-900">Active Subscriptions</h2>
            <p className="text-gray-600 mt-1">All customer subscriptions</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left px-6 py-4 text-gray-700">Tenant</th>
                  <th className="text-left px-6 py-4 text-gray-700">Plan</th>
                  <th className="text-left px-6 py-4 text-gray-700">Amount</th>
                  <th className="text-left px-6 py-4 text-gray-700">Status</th>
                  <th className="text-left px-6 py-4 text-gray-700">Next Billing</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody>
                {subscriptions.map((sub, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900">{sub.tenant}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 rounded-full ${
                        sub.plan === 'Enterprise' 
                          ? 'bg-purple-100 text-purple-700'
                          : sub.plan === 'Growth'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {sub.plan}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-900">${sub.amount}/mo</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 rounded-full ${
                        sub.status === 'Active' 
                          ? 'bg-green-100 text-green-700'
                          : sub.status === 'Trial'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {sub.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{sub.nextBilling}</td>
                    <td className="px-6 py-4">
                      <button className="text-purple-600 hover:text-purple-700">Manage</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Promo Codes */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <div>
              <h2 className="text-gray-900">Promo Codes</h2>
              <p className="text-gray-600 mt-1">Create and manage discount codes</p>
            </div>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Create Code
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left px-6 py-4 text-gray-700">Code</th>
                  <th className="text-left px-6 py-4 text-gray-700">Discount</th>
                  <th className="text-left px-6 py-4 text-gray-700">Uses</th>
                  <th className="text-left px-6 py-4 text-gray-700">Expires</th>
                  <th className="text-left px-6 py-4 text-gray-700">Status</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="px-6 py-4 text-gray-900">LAUNCH50</td>
                  <td className="px-6 py-4 text-gray-600">50% off</td>
                  <td className="px-6 py-4 text-gray-600">45 / 100</td>
                  <td className="px-6 py-4 text-gray-600">2024-12-31</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex px-3 py-1 bg-green-100 text-green-700 rounded-full">Active</span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-purple-600 hover:text-purple-700">Edit</button>
                  </td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="px-6 py-4 text-gray-900">WELCOME20</td>
                  <td className="px-6 py-4 text-gray-600">20% off</td>
                  <td className="px-6 py-4 text-gray-600">123 / Unlimited</td>
                  <td className="px-6 py-4 text-gray-600">Never</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex px-3 py-1 bg-green-100 text-green-700 rounded-full">Active</span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-purple-600 hover:text-purple-700">Edit</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
