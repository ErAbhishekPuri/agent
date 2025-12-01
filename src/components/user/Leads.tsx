import React, { useState } from 'react';
import { Upload, Search, Filter, Phone, Trash2, FolderInput, MoreVertical } from 'lucide-react';

export function Leads() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLeads, setSelectedLeads] = useState<number[]>([]);

  const leads = [
    { id: 1, name: 'Sarah Johnson', phone: '+1 (555) 123-4567', status: 'Called', lastCall: '2 hours ago', score: 8.5, campaign: 'Q4 Outreach' },
    { id: 2, name: 'Michael Chen', phone: '+1 (555) 234-5678', status: 'Pending', lastCall: 'Never', score: 0, campaign: 'New Leads' },
    { id: 3, name: 'Emily Rodriguez', phone: '+1 (555) 345-6789', status: 'Interested', lastCall: '1 day ago', score: 9.2, campaign: 'Q4 Outreach' },
    { id: 4, name: 'David Park', phone: '+1 (555) 456-7890', status: 'Called', lastCall: '3 hours ago', score: 6.8, campaign: 'Follow-up' },
    { id: 5, name: 'Jessica Williams', phone: '+1 (555) 567-8901', status: 'Not Interested', lastCall: '2 days ago', score: 2.1, campaign: 'Q4 Outreach' },
    { id: 6, name: 'Robert Taylor', phone: '+1 (555) 678-9012', status: 'Pending', lastCall: 'Never', score: 0, campaign: 'New Leads' },
    { id: 7, name: 'Amanda Lee', phone: '+1 (555) 789-0123', status: 'Callback', lastCall: '5 hours ago', score: 7.5, campaign: 'Follow-up' },
    { id: 8, name: 'Christopher Brown', phone: '+1 (555) 890-1234', status: 'Interested', lastCall: '1 day ago', score: 8.9, campaign: 'Q4 Outreach' },
  ];

  const toggleLeadSelection = (id: number) => {
    setSelectedLeads(prev => 
      prev.includes(id) ? prev.filter(leadId => leadId !== id) : [...prev, id]
    );
  };

  const toggleAllLeads = () => {
    setSelectedLeads(selectedLeads.length === leads.length ? [] : leads.map(l => l.id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-gray-900 mb-1">Lead Management</h1>
              <p className="text-gray-600">Upload, organize, and manage your leads</p>
            </div>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
              <Upload className="w-5 h-5" />
              Upload CSV
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Filters and Search */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6 shadow-sm">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search leads..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>All Status</option>
              <option>Pending</option>
              <option>Called</option>
              <option>Interested</option>
              <option>Not Interested</option>
              <option>Callback</option>
            </select>

            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>All Campaigns</option>
              <option>Q4 Outreach</option>
              <option>New Leads</option>
              <option>Follow-up</option>
            </select>

            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>All Scores</option>
              <option>High (8-10)</option>
              <option>Medium (5-7)</option>
              <option>Low (0-4)</option>
            </select>

            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
              <Filter className="w-5 h-5" />
              More Filters
            </button>
          </div>
        </div>

        {/* Bulk Actions */}
        {selectedLeads.length > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 flex items-center justify-between">
            <span className="text-blue-900">
              {selectedLeads.length} lead{selectedLeads.length > 1 ? 's' : ''} selected
            </span>
            <div className="flex gap-2">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Call Selected
              </button>
              <button className="bg-white text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors border border-gray-300 flex items-center gap-2">
                <FolderInput className="w-4 h-4" />
                Move to Campaign
              </button>
              <button className="bg-white text-red-600 px-4 py-2 rounded-lg hover:bg-red-50 transition-colors border border-gray-300 flex items-center gap-2">
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          </div>
        )}

        {/* Leads Table */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-6 py-4">
                    <input 
                      type="checkbox" 
                      checked={selectedLeads.length === leads.length}
                      onChange={toggleAllLeads}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded"
                    />
                  </th>
                  <th className="text-left px-6 py-4 text-gray-700">Name</th>
                  <th className="text-left px-6 py-4 text-gray-700">Phone</th>
                  <th className="text-left px-6 py-4 text-gray-700">Status</th>
                  <th className="text-left px-6 py-4 text-gray-700">Last Call</th>
                  <th className="text-left px-6 py-4 text-gray-700">Interest Score</th>
                  <th className="text-left px-6 py-4 text-gray-700">Campaign</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <input 
                        type="checkbox" 
                        checked={selectedLeads.includes(lead.id)}
                        onChange={() => toggleLeadSelection(lead.id)}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded"
                      />
                    </td>
                    <td className="px-6 py-4 text-gray-900">{lead.name}</td>
                    <td className="px-6 py-4 text-gray-600">{lead.phone}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 rounded-full ${
                        lead.status === 'Interested' 
                          ? 'bg-green-100 text-green-700' 
                          : lead.status === 'Not Interested'
                          ? 'bg-red-100 text-red-700'
                          : lead.status === 'Called'
                          ? 'bg-blue-100 text-blue-700'
                          : lead.status === 'Callback'
                          ? 'bg-purple-100 text-purple-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{lead.lastCall}</td>
                    <td className="px-6 py-4">
                      {lead.score > 0 ? (
                        <div className="flex items-center gap-2">
                          <div className="w-full max-w-[80px] bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${
                                lead.score >= 7 ? 'bg-green-500' : lead.score >= 5 ? 'bg-yellow-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${lead.score * 10}%` }}
                            />
                          </div>
                          <span className="text-gray-900 min-w-[30px]">{lead.score}</span>
                        </div>
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-gray-600">{lead.campaign}</td>
                    <td className="px-6 py-4">
                      <button className="text-gray-400 hover:text-gray-600 transition-colors">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
            <span className="text-gray-600">Showing 1 to 8 of 2,543 leads</span>
            <div className="flex gap-2">
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                Previous
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">1</button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">2</button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">3</button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
