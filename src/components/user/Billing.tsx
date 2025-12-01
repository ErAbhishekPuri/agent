import React from 'react';
import { Check, Download, CreditCard } from 'lucide-react';

export function Billing() {
  const plans = [
    {
      name: 'Starter',
      price: 99,
      description: 'Perfect for small teams getting started',
      features: [
        '1,000 calls per month',
        '2 team members',
        'Basic scripts',
        'Email support',
        'Call recordings',
      ],
      current: false,
    },
    {
      name: 'Growth',
      price: 299,
      description: 'For growing teams that need more',
      features: [
        '5,000 calls per month',
        '10 team members',
        'Advanced scripts & variables',
        'Priority support',
        'Call recordings & analytics',
        'Custom AI voice',
        'API access',
      ],
      current: true,
    },
    {
      name: 'Enterprise',
      price: 999,
      description: 'For large organizations with custom needs',
      features: [
        'Unlimited calls',
        'Unlimited team members',
        'Custom scripts & integrations',
        'Dedicated support',
        'Advanced analytics',
        'Custom AI training',
        'White-label options',
        'SLA guarantee',
      ],
      current: false,
    },
  ];

  const invoices = [
    { id: 'INV-001', date: '2024-11-01', amount: 299, status: 'Paid', plan: 'Growth' },
    { id: 'INV-002', date: '2024-10-01', amount: 299, status: 'Paid', plan: 'Growth' },
    { id: 'INV-003', date: '2024-09-01', amount: 299, status: 'Paid', plan: 'Growth' },
    { id: 'INV-004', date: '2024-08-01', amount: 99, status: 'Paid', plan: 'Starter' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-gray-900 mb-1">Billing & Subscription</h1>
          <p className="text-gray-600">Manage your subscription and payment methods</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Current Usage */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-8">
          <h2 className="text-gray-900 mb-6">Current Usage</h2>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <div className="text-gray-600 mb-2">Calls This Month</div>
              <div className="text-3xl text-gray-900 mb-2">1,847</div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '37%' }} />
              </div>
              <div className="text-gray-600 mt-2">37% of 5,000 calls</div>
            </div>

            <div>
              <div className="text-gray-600 mb-2">Minutes Used</div>
              <div className="text-3xl text-gray-900 mb-2">4,235</div>
              <div className="text-gray-500">Included in plan</div>
            </div>

            <div>
              <div className="text-gray-600 mb-2">Next Billing Date</div>
              <div className="text-3xl text-gray-900 mb-2">Dec 1</div>
              <div className="text-gray-500">2024</div>
            </div>
          </div>
        </div>

        {/* Subscription Plans */}
        <div className="mb-8">
          <h2 className="text-gray-900 mb-6">Subscription Plans</h2>
          <div className="grid grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`bg-white rounded-xl border-2 shadow-sm p-6 ${
                  plan.current ? 'border-blue-600' : 'border-gray-200'
                }`}
              >
                {plan.current && (
                  <div className="inline-flex px-3 py-1 bg-blue-100 text-blue-700 rounded-full mb-4">
                    Current Plan
                  </div>
                )}
                <h3 className="text-gray-900 mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl text-gray-900">${plan.price}</span>
                  <span className="text-gray-600">/month</span>
                </div>
                <p className="text-gray-600 mb-6">{plan.description}</p>
                
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 rounded-lg transition-colors ${
                    plan.current
                      ? 'bg-gray-100 text-gray-700 cursor-default'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                  disabled={plan.current}
                >
                  {plan.current ? 'Current Plan' : 'Upgrade'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-gray-900">Payment Method</h2>
            <button className="text-blue-600 hover:text-blue-700">Update</button>
          </div>
          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-gray-600" />
            </div>
            <div className="flex-1">
              <div className="text-gray-900">Visa ending in 4242</div>
              <div className="text-gray-600">Expires 12/2025</div>
            </div>
            <div className="text-gray-600">Default</div>
          </div>
        </div>

        {/* Billing History */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-gray-900">Billing History</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left px-6 py-4 text-gray-700">Invoice</th>
                  <th className="text-left px-6 py-4 text-gray-700">Date</th>
                  <th className="text-left px-6 py-4 text-gray-700">Plan</th>
                  <th className="text-left px-6 py-4 text-gray-700">Amount</th>
                  <th className="text-left px-6 py-4 text-gray-700">Status</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((invoice) => (
                  <tr key={invoice.id} className="border-b border-gray-100">
                    <td className="px-6 py-4 text-gray-900">{invoice.id}</td>
                    <td className="px-6 py-4 text-gray-600">{invoice.date}</td>
                    <td className="px-6 py-4 text-gray-600">{invoice.plan}</td>
                    <td className="px-6 py-4 text-gray-900">${invoice.amount}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex px-3 py-1 bg-green-100 text-green-700 rounded-full">
                        {invoice.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-blue-600 hover:text-blue-700 flex items-center gap-2">
                        <Download className="w-4 h-4" />
                        Download
                      </button>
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
