import React, { useState } from 'react';
import { Key, Settings, Mail, Shield, Activity, Save, Copy } from 'lucide-react';

export function SystemSettings() {
  const [activeTab, setActiveTab] = useState('api');

  const tabs = [
    { id: 'api', label: 'Global API Keys', icon: Key },
    { id: 'routing', label: 'Call Routing', icon: Activity },
    { id: 'email', label: 'Email Templates', icon: Mail },
    { id: 'permissions', label: 'Role Permissions', icon: Shield },
    { id: 'audit', label: 'Audit Logs', icon: Activity },
  ];

  const auditLogs = [
    { time: '2024-11-25 14:32', user: 'Admin', action: 'Updated plan pricing', details: 'Growth plan: $249 → $299' },
    { time: '2024-11-25 12:15', user: 'Admin', action: 'Suspended tenant', details: 'Suspended Company (Payment failure)' },
    { time: '2024-11-24 18:45', user: 'Support', action: 'Resolved ticket', details: 'Ticket #1234' },
    { time: '2024-11-24 16:22', user: 'Admin', action: 'Created promo code', details: 'LAUNCH50 - 50% off' },
    { time: '2024-11-24 10:05', user: 'Admin', action: 'Updated API configuration', details: 'VAPI endpoint updated' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-gray-900 mb-1">System Settings</h1>
          <p className="text-gray-600">Platform configuration and system controls</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-12 gap-6">
          {/* Sidebar Tabs */}
          <div className="col-span-3">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors ${
                      activeTab === tab.id
                        ? 'bg-purple-50 text-purple-600'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content Area */}
          <div className="col-span-9">
            {activeTab === 'api' && (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <h2 className="text-gray-900 mb-6">Global API Keys</h2>
                <div className="space-y-6">
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                    <p className="text-purple-900">
                      These API keys are used for platform-wide integrations. Handle with extreme care.
                    </p>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">VAPI API Key</label>
                    <div className="flex gap-2">
                      <input
                        type="password"
                        defaultValue="vapi_sk_1234567890abcdef"
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                      <button className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2">
                        <Copy className="w-4 h-4" />
                        Copy
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Twilio Account SID</label>
                    <div className="flex gap-2">
                      <input
                        type="password"
                        defaultValue="ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                      <button className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2">
                        <Copy className="w-4 h-4" />
                        Copy
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Twilio Auth Token</label>
                    <div className="flex gap-2">
                      <input
                        type="password"
                        defaultValue="xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                      <button className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2">
                        <Copy className="w-4 h-4" />
                        Copy
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Stripe Secret Key</label>
                    <div className="flex gap-2">
                      <input
                        type="password"
                        defaultValue="sk_live_xxxxxxxxxxxxxxxxxxxxxxxx"
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                      <button className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2">
                        <Copy className="w-4 h-4" />
                        Copy
                      </button>
                    </div>
                  </div>

                  <button className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2">
                    <Save className="w-4 h-4" />
                    Save Configuration
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'routing' && (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <h2 className="text-gray-900 mb-6">Call Routing Configuration</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-gray-700 mb-2">Primary Provider</label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                      <option>VAPI</option>
                      <option>Twilio</option>
                      <option>Bland AI</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Fallback Provider</label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                      <option>Twilio</option>
                      <option>VAPI</option>
                      <option>None</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Max Concurrent Calls</label>
                    <input
                      type="number"
                      defaultValue="1000"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="w-4 h-4 text-purple-600 border-gray-300 rounded" />
                      <span className="text-gray-700">Enable automatic failover</span>
                    </label>
                  </div>

                  <div>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="w-4 h-4 text-purple-600 border-gray-300 rounded" />
                      <span className="text-gray-700">Load balance across providers</span>
                    </label>
                  </div>

                  <button className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2">
                    <Save className="w-4 h-4" />
                    Save Configuration
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'email' && (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <h2 className="text-gray-900 mb-6">Email Templates</h2>
                <div className="space-y-4">
                  {[
                    'Welcome Email',
                    'Password Reset',
                    'Subscription Confirmation',
                    'Invoice Receipt',
                    'Trial Expiring',
                    'Payment Failed',
                  ].map((template) => (
                    <div key={template} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-gray-400" />
                        <span className="text-gray-900">{template}</span>
                      </div>
                      <button className="text-purple-600 hover:text-purple-700">Edit</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'permissions' && (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <h2 className="text-gray-900 mb-6">Role Permissions</h2>
                <div className="space-y-6">
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                      <h3 className="text-gray-900">Super Admin</h3>
                    </div>
                    <div className="p-4 space-y-2">
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked disabled className="w-4 h-4 text-purple-600 border-gray-300 rounded" />
                        <span className="text-gray-700">Full system access</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked disabled className="w-4 h-4 text-purple-600 border-gray-300 rounded" />
                        <span className="text-gray-700">Manage all tenants</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked disabled className="w-4 h-4 text-purple-600 border-gray-300 rounded" />
                        <span className="text-gray-700">Configure system settings</span>
                      </label>
                    </div>
                  </div>

                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                      <h3 className="text-gray-900">Support Agent</h3>
                    </div>
                    <div className="p-4 space-y-2">
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="w-4 h-4 text-purple-600 border-gray-300 rounded" />
                        <span className="text-gray-700">View tenant information</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="w-4 h-4 text-purple-600 border-gray-300 rounded" />
                        <span className="text-gray-700">Manage support tickets</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4 text-purple-600 border-gray-300 rounded" />
                        <span className="text-gray-700">Reset user passwords</span>
                      </label>
                    </div>
                  </div>

                  <button className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2">
                    <Save className="w-4 h-4" />
                    Save Permissions
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'audit' && (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h2 className="text-gray-900">Audit Logs</h2>
                  <p className="text-gray-600 mt-1">Track all admin actions and system changes</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left px-6 py-4 text-gray-700">Time</th>
                        <th className="text-left px-6 py-4 text-gray-700">User</th>
                        <th className="text-left px-6 py-4 text-gray-700">Action</th>
                        <th className="text-left px-6 py-4 text-gray-700">Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      {auditLogs.map((log, index) => (
                        <tr key={index} className="border-b border-gray-100">
                          <td className="px-6 py-4 text-gray-600">{log.time}</td>
                          <td className="px-6 py-4 text-gray-900">{log.user}</td>
                          <td className="px-6 py-4 text-gray-900">{log.action}</td>
                          <td className="px-6 py-4 text-gray-600">{log.details}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
