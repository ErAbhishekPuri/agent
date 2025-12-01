import React, { useState } from 'react';
import { Search, Filter, X, MessageSquare, Clock, User } from 'lucide-react';

export function SupportTickets() {
  const [selectedTicket, setSelectedTicket] = useState<number | null>(null);

  const tickets = [
    {
      id: 1,
      title: 'API integration not working',
      tenant: 'TechStartup Inc',
      email: 'admin@techstartup.com',
      status: 'Open',
      priority: 'High',
      assignee: 'Sarah Johnson',
      created: '2 hours ago',
      messages: [
        { from: 'Customer', text: 'We are unable to connect to the API. Getting 401 errors consistently.', time: '2 hours ago' },
        { from: 'Sarah Johnson', text: 'Thank you for reaching out. Can you please share your API key (first few characters only)?', time: '1 hour ago' },
        { from: 'Customer', text: 'It starts with sk_live_abc...', time: '45 min ago' },
      ]
    },
    {
      id: 2,
      title: 'Billing question about upgrade',
      tenant: 'SalesPro LLC',
      email: 'info@salespro.com',
      status: 'In Progress',
      priority: 'Medium',
      assignee: 'Mike Chen',
      created: '5 hours ago',
      messages: [
        { from: 'Customer', text: 'We want to upgrade to Enterprise but have questions about the pricing.', time: '5 hours ago' },
        { from: 'Mike Chen', text: "I'd be happy to help! Let me get our sales team to reach out with custom pricing options.", time: '4 hours ago' },
      ]
    },
    {
      id: 3,
      title: 'Call quality issues',
      tenant: 'Call Champions',
      email: 'team@callchampions.io',
      status: 'Open',
      priority: 'High',
      assignee: 'Unassigned',
      created: '1 day ago',
      messages: [
        { from: 'Customer', text: 'Our calls have been dropping frequently. Audio quality is poor.', time: '1 day ago' },
      ]
    },
    {
      id: 4,
      title: 'Feature request: Custom voice training',
      tenant: 'Enterprise Corp',
      email: 'admin@enterprisecorp.com',
      status: 'Open',
      priority: 'Low',
      assignee: 'Product Team',
      created: '2 days ago',
      messages: [
        { from: 'Customer', text: 'Would like to train a custom voice model for our brand.', time: '2 days ago' },
      ]
    },
    {
      id: 5,
      title: 'Password reset not working',
      tenant: 'LeadGen Pro',
      email: 'hello@leadgenpro.com',
      status: 'Resolved',
      priority: 'Medium',
      assignee: 'Sarah Johnson',
      created: '3 days ago',
      messages: [
        { from: 'Customer', text: 'Not receiving password reset emails.', time: '3 days ago' },
        { from: 'Sarah Johnson', text: 'Fixed! The email was going to spam. Please check and try again.', time: '3 days ago' },
        { from: 'Customer', text: 'Working now, thank you!', time: '3 days ago' },
      ]
    },
  ];

  const selectedTicketData = tickets.find(t => t.id === selectedTicket);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-gray-900 mb-1">Support & Tickets</h1>
          <p className="text-gray-600">Manage customer support requests</p>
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
                  placeholder="Search tickets..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
              <option>All Status</option>
              <option>Open</option>
              <option>In Progress</option>
              <option>Resolved</option>
            </select>

            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
              <option>All Priority</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>

            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
              <option>All Assignees</option>
              <option>Sarah Johnson</option>
              <option>Mike Chen</option>
              <option>Product Team</option>
              <option>Unassigned</option>
            </select>
          </div>
        </div>

        {/* Tickets List */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="text-left px-6 py-4 text-gray-700">Ticket</th>
                  <th className="text-left px-6 py-4 text-gray-700">Tenant</th>
                  <th className="text-left px-6 py-4 text-gray-700">Status</th>
                  <th className="text-left px-6 py-4 text-gray-700">Priority</th>
                  <th className="text-left px-6 py-4 text-gray-700">Assignee</th>
                  <th className="text-left px-6 py-4 text-gray-700">Created</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody>
                {tickets.map((ticket) => (
                  <tr 
                    key={ticket.id} 
                    onClick={() => setSelectedTicket(ticket.id)}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <td className="px-6 py-4">
                      <div className="text-gray-900">{ticket.title}</div>
                      <div className="text-gray-600">#{ticket.id}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-gray-900">{ticket.tenant}</div>
                      <div className="text-gray-600">{ticket.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 rounded-full ${
                        ticket.status === 'Open' 
                          ? 'bg-blue-100 text-blue-700'
                          : ticket.status === 'In Progress'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-green-100 text-green-700'
                      }`}>
                        {ticket.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 rounded-full ${
                        ticket.priority === 'High' 
                          ? 'bg-red-100 text-red-700'
                          : ticket.priority === 'Medium'
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {ticket.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{ticket.assignee}</td>
                    <td className="px-6 py-4 text-gray-600">{ticket.created}</td>
                    <td className="px-6 py-4">
                      <button className="text-purple-600 hover:text-purple-700">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Ticket Detail Panel */}
      {selectedTicket && selectedTicketData && (
        <>
          <div className="fixed inset-y-0 right-0 w-[700px] bg-white shadow-2xl border-l border-gray-200 overflow-y-auto z-50">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="text-gray-900">{selectedTicketData.title}</h2>
                <p className="text-gray-600">Ticket #{selectedTicketData.id}</p>
              </div>
              <button 
                onClick={() => setSelectedTicket(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Ticket Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-gray-600 mb-1">Status</div>
                  <select 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    defaultValue={selectedTicketData.status}
                  >
                    <option>Open</option>
                    <option>In Progress</option>
                    <option>Resolved</option>
                    <option>Closed</option>
                  </select>
                </div>
                <div>
                  <div className="text-gray-600 mb-1">Priority</div>
                  <select 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    defaultValue={selectedTicketData.priority}
                  >
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>
              </div>

              <div>
                <div className="text-gray-600 mb-1">Assign to</div>
                <select 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  defaultValue={selectedTicketData.assignee}
                >
                  <option>Unassigned</option>
                  <option>Sarah Johnson</option>
                  <option>Mike Chen</option>
                  <option>Product Team</option>
                </select>
              </div>

              {/* Customer Info */}
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-gray-900">{selectedTicketData.tenant}</div>
                    <div className="text-gray-600">{selectedTicketData.email}</div>
                  </div>
                </div>
                <button className="text-purple-600 hover:text-purple-700">View Tenant Profile</button>
              </div>

              {/* Conversation */}
              <div>
                <h3 className="text-gray-900 mb-4">Conversation</h3>
                <div className="space-y-4">
                  {selectedTicketData.messages.map((message, index) => (
                    <div key={index} className={`p-4 rounded-lg ${
                      message.from === 'Customer' 
                        ? 'bg-gray-50 border border-gray-200'
                        : 'bg-purple-50 border border-purple-200'
                    }`}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-900">{message.from}</span>
                          {message.from !== 'Customer' && (
                            <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded text-xs">Staff</span>
                          )}
                        </div>
                        <div className="flex items-center gap-1 text-gray-500">
                          <Clock className="w-4 h-4" />
                          <span className="text-sm">{message.time}</span>
                        </div>
                      </div>
                      <p className="text-gray-700">{message.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reply */}
              <div>
                <h3 className="text-gray-900 mb-3">Reply</h3>
                <textarea
                  placeholder="Type your response..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <div className="flex gap-2 mt-3">
                  <button className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Send Reply
                  </button>
                  <button className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-200 transition-colors">
                    Add Internal Note
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Overlay */}
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setSelectedTicket(null)}
          />
        </>
      )}
    </div>
  );
}
