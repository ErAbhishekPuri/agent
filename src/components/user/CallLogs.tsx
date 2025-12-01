import React, { useState } from 'react';
import { Phone, Calendar, Search, X, Tag, MessageSquare } from 'lucide-react';

export function CallLogs() {
  const [selectedCall, setSelectedCall] = useState<number | null>(null);

  const calls = [
    {
      id: 1,
      leadName: 'Sarah Johnson',
      phone: '+1 (555) 123-4567',
      callTime: '2024-11-25 14:32',
      duration: '3:24',
      outcome: 'Interested',
      interestLevel: 8.5,
      transcript: `Agent: Hello Sarah, this is Alex from AI Calling Platform. How are you today?

Sarah: I'm doing well, thanks for asking.

Agent: Great! I'm reaching out because we help businesses like yours improve their lead qualification process through AI-powered calling systems. I noticed you're in the SaaS space. 

Sarah: Yes, that's right. We've been looking for ways to scale our outreach.

Agent: Perfect! We've helped similar companies increase their conversion rates by 35% on average. Would you be interested in learning more about how we can help TechCorp qualify more leads without adding headcount?

Sarah: That sounds interesting. Yes, I'd like to learn more.

Agent: Excellent! I'll have our team send over some information and schedule a detailed demo. What's the best email to reach you?

Sarah: sarah@techcorp.com would be great.

Agent: Perfect, we'll be in touch within 24 hours. Thank you for your time, Sarah!`,
      summary: 'Lead expressed strong interest in the product. Currently looking for solutions to scale outreach without hiring. Ready for a demo. Mentioned budget approval process takes 2-3 weeks.',
      tags: ['Hot Lead', 'Budget Confirmed', 'Decision Maker'],
      notes: []
    },
    {
      id: 2,
      leadName: 'Michael Chen',
      phone: '+1 (555) 234-5678',
      callTime: '2024-11-25 14:15',
      duration: '2:15',
      outcome: 'Not Interested',
      interestLevel: 2.1,
      transcript: `Agent: Hello Michael, this is Alex from AI Calling Platform.

Michael: I'm really busy right now.

Agent: I understand. I'll be brief. We help businesses improve their lead qualification process through AI. Would you have just a minute?

Michael: Not really interested in AI solutions right now. Thanks anyway.

Agent: No problem, I appreciate your time. Have a great day!`,
      summary: 'Lead was not interested and seemed busy. Did not want to engage in conversation about AI solutions.',
      tags: ['Not Interested'],
      notes: []
    },
    {
      id: 3,
      leadName: 'Emily Rodriguez',
      phone: '+1 (555) 345-6789',
      callTime: '2024-11-25 13:48',
      duration: '5:42',
      outcome: 'Callback Requested',
      interestLevel: 7.8,
      transcript: `Agent: Hello Emily, this is Alex from AI Calling Platform.

Emily: Hi Alex, good timing actually. I was just looking into AI calling solutions.

Agent: That's great! What prompted your search?

Emily: We're a growing sales team and we're struggling to keep up with lead qualification. We need something scalable.

Agent: That's exactly what we specialize in. Our AI agents can handle initial qualification calls, freeing up your team for high-value conversations.

Emily: That sounds promising. Can you tell me more about pricing and implementation?

Agent: Absolutely. We have several tiers depending on call volume. Would you be available for a detailed demo next week?

Emily: Let me check my calendar and get back to you. Can you call me back Thursday afternoon?

Agent: Of course! I'll reach out Thursday at 2 PM. Does that work?

Emily: Perfect, talk to you then!`,
      summary: 'Lead is actively looking for AI calling solutions. Expressed interest in pricing and implementation details. Requested callback on Thursday at 2 PM for detailed discussion.',
      tags: ['Callback Scheduled', 'High Intent', 'Growing Team'],
      notes: []
    },
  ];

  const selectedCallData = calls.find(call => call.id === selectedCall);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-gray-900 mb-1">Call Logs</h1>
          <p className="text-gray-600">View and analyze all your call activity</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6 shadow-sm">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name or phone..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>All Outcomes</option>
              <option>Interested</option>
              <option>Not Interested</option>
              <option>Callback Requested</option>
              <option>Voicemail</option>
            </select>

            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Last 90 Days</option>
              <option>All Time</option>
            </select>
          </div>
        </div>

        {/* Calls Table */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="text-left px-6 py-4 text-gray-700">Lead Name</th>
                  <th className="text-left px-6 py-4 text-gray-700">Phone</th>
                  <th className="text-left px-6 py-4 text-gray-700">Call Time</th>
                  <th className="text-left px-6 py-4 text-gray-700">Duration</th>
                  <th className="text-left px-6 py-4 text-gray-700">Outcome</th>
                  <th className="text-left px-6 py-4 text-gray-700">Interest Level</th>
                </tr>
              </thead>
              <tbody>
                {calls.map((call) => (
                  <tr 
                    key={call.id} 
                    onClick={() => setSelectedCall(call.id)}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <td className="px-6 py-4 text-gray-900">{call.leadName}</td>
                    <td className="px-6 py-4 text-gray-600">{call.phone}</td>
                    <td className="px-6 py-4 text-gray-600">{call.callTime}</td>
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
                              call.interestLevel >= 7 ? 'bg-green-500' : call.interestLevel >= 5 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${call.interestLevel * 10}%` }}
                          />
                        </div>
                        <span className="text-gray-900 min-w-[30px]">{call.interestLevel}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Call Detail Drawer */}
      {selectedCall && selectedCallData && (
        <div className="fixed inset-y-0 right-0 w-[600px] bg-white shadow-2xl border-l border-gray-200 overflow-y-auto z-50">
          <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
            <div>
              <h2 className="text-gray-900">Call Details</h2>
              <p className="text-gray-600">{selectedCallData.leadName}</p>
            </div>
            <button 
              onClick={() => setSelectedCall(null)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* Call Info */}
            <div>
              <h3 className="text-gray-900 mb-4">Call Information</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-600">{selectedCallData.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-600">{selectedCallData.callTime}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-gray-600">Duration: {selectedCallData.duration}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`inline-flex px-3 py-1 rounded-full ${
                    selectedCallData.outcome === 'Interested' 
                      ? 'bg-green-100 text-green-700' 
                      : selectedCallData.outcome === 'Not Interested'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-blue-100 text-blue-700'
                  }`}>
                    {selectedCallData.outcome}
                  </span>
                </div>
              </div>
            </div>

            {/* AI Summary */}
            <div>
              <h3 className="text-gray-900 mb-4">AI Summary</h3>
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <p className="text-gray-700">{selectedCallData.summary}</p>
              </div>
            </div>

            {/* Interest Score */}
            <div>
              <h3 className="text-gray-900 mb-4">Interest Score</h3>
              <div className="flex items-center gap-4">
                <div className="flex-1 bg-gray-200 rounded-full h-3">
                  <div 
                    className={`h-3 rounded-full ${
                      selectedCallData.interestLevel >= 7 ? 'bg-green-500' : selectedCallData.interestLevel >= 5 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${selectedCallData.interestLevel * 10}%` }}
                  />
                </div>
                <span className="text-gray-900 text-xl">{selectedCallData.interestLevel}/10</span>
              </div>
            </div>

            {/* Tags */}
            <div>
              <h3 className="text-gray-900 mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2 mb-3">
                {selectedCallData.tags.map((tag, index) => (
                  <span key={index} className="inline-flex items-center gap-1 px-3 py-1 bg-purple-100 text-purple-700 rounded-full">
                    <Tag className="w-4 h-4" />
                    {tag}
                  </span>
                ))}
              </div>
              <button className="text-blue-600 hover:text-blue-700 flex items-center gap-2">
                <Tag className="w-4 h-4" />
                Add Tag
              </button>
            </div>

            {/* Full Transcript */}
            <div>
              <h3 className="text-gray-900 mb-4">Full Transcript</h3>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <pre className="text-gray-700 whitespace-pre-wrap font-sans leading-relaxed">
                  {selectedCallData.transcript}
                </pre>
              </div>
            </div>

            {/* Follow-up Notes */}
            <div>
              <h3 className="text-gray-900 mb-4">Follow-up Notes</h3>
              <textarea
                placeholder="Add notes about this call..."
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Add Note
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Overlay */}
      {selectedCall && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setSelectedCall(null)}
        />
      )}
    </div>
  );
}
