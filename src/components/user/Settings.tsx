import React, { useState } from 'react';
import { Building, Users, Key, Phone, Bell, Save } from 'lucide-react';

export function Settings() {
  const [activeTab, setActiveTab] = useState('business');

  const tabs = [
    { id: 'business', label: 'Business Profile', icon: Building },
    { id: 'users', label: 'Users & Roles', icon: Users },
    { id: 'api', label: 'API Keys', icon: Key },
    { id: 'phone', label: 'Phone Settings', icon: Phone },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-gray-900 mb-1">Settings</h1>
          <p className="text-gray-600">Manage your account and platform settings</p>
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
                        ? 'bg-blue-50 text-blue-600'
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
            {activeTab === 'business' && (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <h2 className="text-gray-900 mb-6">Business Profile</h2>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 mb-2">Company Name</label>
                      <input
                        type="text"
                        defaultValue="Acme Corp"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-2">Industry</label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option>SaaS</option>
                        <option>E-commerce</option>
                        <option>Consulting</option>
                        <option>Real Estate</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Company Website</label>
                    <input
                      type="url"
                      defaultValue="https://acmecorp.com"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Business Address</label>
                    <input
                      type="text"
                      defaultValue="123 Main St, San Francisco, CA 94102"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 mb-2">Contact Email</label>
                      <input
                        type="email"
                        defaultValue="contact@acmecorp.com"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-2">Contact Phone</label>
                      <input
                        type="tel"
                        defaultValue="+1 (555) 123-4567"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                    <Save className="w-4 h-4" />
                    Save Changes
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
                <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                  <div>
                    <h2 className="text-gray-900">Team Members</h2>
                    <p className="text-gray-600 mt-1">Manage user access and permissions</p>
                  </div>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                    Invite User
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left px-6 py-4 text-gray-700">Name</th>
                        <th className="text-left px-6 py-4 text-gray-700">Email</th>
                        <th className="text-left px-6 py-4 text-gray-700">Role</th>
                        <th className="text-left px-6 py-4 text-gray-700">Status</th>
                        <th className="px-6 py-4"></th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-100">
                        <td className="px-6 py-4 text-gray-900">Alex Johnson</td>
                        <td className="px-6 py-4 text-gray-600">alex@acmecorp.com</td>
                        <td className="px-6 py-4">
                          <span className="inline-flex px-3 py-1 bg-purple-100 text-purple-700 rounded-full">Admin</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex px-3 py-1 bg-green-100 text-green-700 rounded-full">Active</span>
                        </td>
                        <td className="px-6 py-4">
                          <button className="text-blue-600 hover:text-blue-700">Edit</button>
                        </td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="px-6 py-4 text-gray-900">Sarah Miller</td>
                        <td className="px-6 py-4 text-gray-600">sarah@acmecorp.com</td>
                        <td className="px-6 py-4">
                          <span className="inline-flex px-3 py-1 bg-blue-100 text-blue-700 rounded-full">Member</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex px-3 py-1 bg-green-100 text-green-700 rounded-full">Active</span>
                        </td>
                        <td className="px-6 py-4">
                          <button className="text-blue-600 hover:text-blue-700">Edit</button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'api' && (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <h2 className="text-gray-900 mb-6">API Keys</h2>
                <div className="space-y-6">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-blue-900">
                      Use these API keys to integrate AI Calling Platform with your applications. Keep them secure and never share them publicly.
                    </p>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Production API Key</label>
                    <div className="flex gap-2">
                      <input
                        type="password"
                        defaultValue="sk_live_1234567890abcdef"
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        readOnly
                      />
                      <button className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                        Copy
                      </button>
                      <button className="px-4 py-3 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors">
                        Revoke
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Test API Key</label>
                    <div className="flex gap-2">
                      <input
                        type="password"
                        defaultValue="sk_test_9876543210fedcba"
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        readOnly
                      />
                      <button className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                        Copy
                      </button>
                    </div>
                  </div>

                  <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                    Generate New Key
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'phone' && (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <h2 className="text-gray-900 mb-6">Phone Number Settings</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-gray-700 mb-2">Calling Provider</label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>VAPI</option>
                      <option>Twilio</option>
                      <option>Bland AI</option>
                      <option>Custom SIP</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Outbound Caller ID</label>
                    <input
                      type="tel"
                      defaultValue="+1 (555) 100-2000"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <p className="text-gray-500 mt-2">This number will appear on recipient's caller ID</p>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">AI Voice</label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>Professional Male (Default)</option>
                      <option>Professional Female</option>
                      <option>Friendly Male</option>
                      <option>Friendly Female</option>
                      <option>Custom Voice</option>
                    </select>
                  </div>

                  <div>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 border-gray-300 rounded" />
                      <span className="text-gray-700">Enable voicemail detection</span>
                    </label>
                  </div>

                  <div>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 border-gray-300 rounded" />
                      <span className="text-gray-700">Record all calls</span>
                    </label>
                  </div>

                  <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                    <Save className="w-4 h-4" />
                    Save Settings
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <h2 className="text-gray-900 mb-6">Notification Preferences</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-gray-900 mb-4">Email Notifications</h3>
                    <div className="space-y-3">
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 border-gray-300 rounded" />
                        <span className="text-gray-700">Daily summary of call activity</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 border-gray-300 rounded" />
                        <span className="text-gray-700">Interested leads (high scores)</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4 text-blue-600 border-gray-300 rounded" />
                        <span className="text-gray-700">Campaign completion alerts</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4 text-blue-600 border-gray-300 rounded" />
                        <span className="text-gray-700">Weekly performance reports</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-gray-900 mb-4">In-App Notifications</h3>
                    <div className="space-y-3">
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 border-gray-300 rounded" />
                        <span className="text-gray-700">New interested leads</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 border-gray-300 rounded" />
                        <span className="text-gray-700">Callback reminders</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 border-gray-300 rounded" />
                        <span className="text-gray-700">System updates</span>
                      </label>
                    </div>
                  </div>

                  <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                    <Save className="w-4 h-4" />
                    Save Preferences
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
