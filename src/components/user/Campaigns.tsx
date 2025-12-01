import React, { useState } from 'react';
import { Plus, Play, Pause, Edit, Trash2, Users, Phone, TrendingUp } from 'lucide-react';

export function Campaigns() {
  const [showCreateForm, setShowCreateForm] = useState(false);

  const campaigns = [
    { 
      id: 1, 
      name: 'Q4 Outreach', 
      script: 'Sales Pitch v2', 
      status: 'Active', 
      leads: 856, 
      callsMade: 412, 
      interestedLeads: 89,
      avgScore: 7.2,
      createdAt: '2024-11-01'
    },
    { 
      id: 2, 
      name: 'Follow-up Campaign', 
      script: 'Follow-up Script', 
      status: 'Active', 
      leads: 324, 
      callsMade: 178, 
      interestedLeads: 45,
      avgScore: 6.8,
      createdAt: '2024-11-10'
    },
    { 
      id: 3, 
      name: 'Product Launch', 
      script: 'Product Intro', 
      status: 'Paused', 
      leads: 1200, 
      callsMade: 523, 
      interestedLeads: 112,
      avgScore: 8.1,
      createdAt: '2024-10-15'
    },
    { 
      id: 4, 
      name: 'New Leads Batch', 
      script: 'Initial Contact', 
      status: 'Draft', 
      leads: 445, 
      callsMade: 0, 
      interestedLeads: 0,
      avgScore: 0,
      createdAt: '2024-11-20'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-gray-900 mb-1">Campaign Management</h1>
              <p className="text-gray-600">Create and manage your calling campaigns</p>
            </div>
            <button 
              onClick={() => setShowCreateForm(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Create Campaign
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Create Campaign Form */}
        {showCreateForm && (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6">
            <h2 className="text-gray-900 mb-6">Create New Campaign</h2>
            
            <div className="space-y-6">
              {/* Step 1 */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center">
                    1
                  </div>
                  <h3 className="text-gray-900">Campaign Details</h3>
                </div>
                <div className="pl-11 space-y-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Campaign Name</label>
                    <input
                      type="text"
                      placeholder="Enter campaign name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-gray-200 text-gray-600 rounded-full flex items-center justify-center">
                    2
                  </div>
                  <h3 className="text-gray-900">Select Script</h3>
                </div>
                <div className="pl-11">
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Select a script</option>
                    <option>Sales Pitch v2</option>
                    <option>Follow-up Script</option>
                    <option>Product Intro</option>
                    <option>Initial Contact</option>
                  </select>
                </div>
              </div>

              {/* Step 3 */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-gray-200 text-gray-600 rounded-full flex items-center justify-center">
                    3
                  </div>
                  <h3 className="text-gray-900">Lead Group</h3>
                </div>
                <div className="pl-11">
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Select lead group</option>
                    <option>All Pending Leads (312)</option>
                    <option>High Score Leads (89)</option>
                    <option>Recent Uploads (156)</option>
                    <option>Callback Requested (34)</option>
                  </select>
                </div>
              </div>

              {/* Step 4 */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-gray-200 text-gray-600 rounded-full flex items-center justify-center">
                    4
                  </div>
                  <h3 className="text-gray-900">Call Frequency</h3>
                </div>
                <div className="pl-11 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 mb-2">Calls per day</label>
                      <input
                        type="number"
                        placeholder="100"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-2">Time window</label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option>9 AM - 5 PM</option>
                        <option>10 AM - 6 PM</option>
                        <option>8 AM - 8 PM</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                  Create & Start Campaign
                </button>
                <button className="bg-white text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-300">
                  Save as Draft
                </button>
                <button 
                  onClick={() => setShowCreateForm(false)}
                  className="bg-white text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Campaign List */}
        <div className="space-y-4">
          {campaigns.map((campaign) => (
            <div key={campaign.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-gray-900">{campaign.name}</h3>
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      campaign.status === 'Active' 
                        ? 'bg-green-100 text-green-700' 
                        : campaign.status === 'Paused'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {campaign.status}
                    </span>
                  </div>
                  <p className="text-gray-600">Script: {campaign.script} • Created {campaign.createdAt}</p>
                </div>

                <div className="flex gap-2">
                  {campaign.status === 'Active' ? (
                    <button className="p-2 text-yellow-600 hover:bg-yellow-50 rounded-lg transition-colors">
                      <Pause className="w-5 h-5" />
                    </button>
                  ) : (
                    <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                      <Play className="w-5 h-5" />
                    </button>
                  )}
                  <button className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                    <Edit className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-gray-600">Total Leads</div>
                    <div className="text-gray-900 text-xl">{campaign.leads}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <Phone className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <div className="text-gray-600">Calls Made</div>
                    <div className="text-gray-900 text-xl">{campaign.callsMade}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-gray-600">Interested</div>
                    <div className="text-gray-900 text-xl">{campaign.interestedLeads}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <div className="text-gray-600">Avg. Score</div>
                    <div className="text-gray-900 text-xl">{campaign.avgScore > 0 ? campaign.avgScore : '—'}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
