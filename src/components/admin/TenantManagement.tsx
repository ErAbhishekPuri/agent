import React, { useState } from 'react';
import { Search, Filter, MoreVertical, Eye, Lock, Unlock, X } from 'lucide-react';

export function TenantManagement() {
  const [selectedTenant, setSelectedTenant] = useState<number | null>(null);

  const tenants = [
    { 
      id: 1, 
      company: 'TechStartup Inc', 
      email: 'admin@techstartup.com', 
      plan: 'Growth', 
      status: 'Active',
      users: 5,
      calls: 2847,
      usage: 8234,
      createdAt: '2024-08-15'
    },
    { 
      id: 2, 
      company: 'SalesPro LLC', 
      email: 'info@salespro.com', 
      plan: 'Starter', 
      status: 'Active',
      users: 2,
      calls: 892,
      usage: 2456,
      createdAt: '2024-09-22'
    },
    { 
      id: 3, 
      company: 'Enterprise Corp', 
      email: 'admin@enterprisecorp.com', 
      plan: 'Enterprise', 
      status: 'Active',
      users: 25,
      calls: 12543,
      usage: 45678,
      createdAt: '2024-01-10'
    },
    { 
      id: 4, 
      company: 'Call Champions', 
      email: 'team@callchampions.io', 
      plan: 'Growth', 
      status: 'Trial',
      users: 3,
      calls: 234,
      usage: 678,
      createdAt: '2024-11-20'
    },
    { 
      id: 5, 
      company: 'Suspended Company', 
      email: 'admin@suspended.com', 
      plan: 'Growth', 
      status: 'Suspended',
      users: 4,
      calls: 0,
      usage: 0,
      createdAt: '2024-07-05'
    },
  ];

  const selectedTenantData = tenants.find(t => t.id === selectedTenant);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-gray-900 mb-1">Tenant Management</h1>
          <p className="text-gray-600">Manage customer accounts and access</p>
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
                  placeholder="Search by company or email..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
              <option>All Plans</option>
              <option>Starter</option>
              <option>Growth</option>
              <option>Enterprise</option>
            </select>

            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
              <option>All Status</option>
              <option>Active</option>
              <option>Trial</option>
              <option>Suspended</option>
            </select>

            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
              <Filter className="w-5 h-5" />
              More Filters
            </button>
          </div>
        </div>

        {/* Tenants Table */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="text-left px-6 py-4 text-gray-700">Company</th>
                  <th className="text-left px-6 py-4 text-gray-700">Email</th>
                  <th className="text-left px-6 py-4 text-gray-700">Plan</th>
                  <th className="text-left px-6 py-4 text-gray-700">Status</th>
                  <th className="text-left px-6 py-4 text-gray-700">Users</th>
                  <th className="text-left px-6 py-4 text-gray-700">Calls (Month)</th>
                  <th className="text-left px-6 py-4 text-gray-700">Created</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody>
                {tenants.map((tenant) => (
                  <tr key={tenant.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-gray-900">{tenant.company}</td>
                    <td className="px-6 py-4 text-gray-600">{tenant.email}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 rounded-full ${
                        tenant.plan === 'Enterprise' 
                          ? 'bg-purple-100 text-purple-700'
                          : tenant.plan === 'Growth'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {tenant.plan}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 rounded-full ${
                        tenant.status === 'Active' 
                          ? 'bg-green-100 text-green-700'
                          : tenant.status === 'Trial'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {tenant.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{tenant.users}</td>
                    <td className="px-6 py-4 text-gray-600">{tenant.calls.toLocaleString()}</td>
                    <td className="px-6 py-4 text-gray-600">{tenant.createdAt}</td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => setSelectedTenant(tenant.id)}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                      >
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
            <span className="text-gray-600">Showing 1 to 5 of 1,247 tenants</span>
            <div className="flex gap-2">
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                Previous
              </button>
              <button className="px-4 py-2 bg-purple-600 text-white rounded-lg">1</button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">2</button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">3</button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tenant Detail Panel */}
      {selectedTenant && selectedTenantData && (
        <>
          <div className="fixed inset-y-0 right-0 w-[600px] bg-white shadow-2xl border-l border-gray-200 overflow-y-auto z-50">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="text-gray-900">Tenant Details</h2>
                <p className="text-gray-600">{selectedTenantData.company}</p>
              </div>
              <button 
                onClick={() => setSelectedTenant(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Account Info */}
              <div>
                <h3 className="text-gray-900 mb-4">Account Information</h3>
                <div className="space-y-3">
                  <div>
                    <div className="text-gray-600">Company Name</div>
                    <div className="text-gray-900">{selectedTenantData.company}</div>
                  </div>
                  <div>
                    <div className="text-gray-600">Email</div>
                    <div className="text-gray-900">{selectedTenantData.email}</div>
                  </div>
                  <div>
                    <div className="text-gray-600">Plan</div>
                    <span className={`inline-flex px-3 py-1 rounded-full ${
                      selectedTenantData.plan === 'Enterprise' 
                        ? 'bg-purple-100 text-purple-700'
                        : selectedTenantData.plan === 'Growth'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {selectedTenantData.plan}
                    </span>
                  </div>
                  <div>
                    <div className="text-gray-600">Status</div>
                    <span className={`inline-flex px-3 py-1 rounded-full ${
                      selectedTenantData.status === 'Active' 
                        ? 'bg-green-100 text-green-700'
                        : selectedTenantData.status === 'Trial'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {selectedTenantData.status}
                    </span>
                  </div>
                  <div>
                    <div className="text-gray-600">Created</div>
                    <div className="text-gray-900">{selectedTenantData.createdAt}</div>
                  </div>
                </div>
              </div>

              {/* Usage Stats */}
              <div>
                <h3 className="text-gray-900 mb-4">Usage Statistics</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-gray-600 mb-1">Total Users</div>
                    <div className="text-2xl text-gray-900">{selectedTenantData.users}</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-gray-600 mb-1">Calls (Month)</div>
                    <div className="text-2xl text-gray-900">{selectedTenantData.calls.toLocaleString()}</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-gray-600 mb-1">Minutes Used</div>
                    <div className="text-2xl text-gray-900">{selectedTenantData.usage.toLocaleString()}</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-gray-600 mb-1">Revenue (MRR)</div>
                    <div className="text-2xl text-gray-900">
                      ${selectedTenantData.plan === 'Enterprise' ? '999' : selectedTenantData.plan === 'Growth' ? '299' : '99'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div>
                <h3 className="text-gray-900 mb-4">Actions</h3>
                <div className="space-y-3">
                  <button className="w-full flex items-center gap-3 px-4 py-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors">
                    <Eye className="w-5 h-5" />
                    View as Tenant
                  </button>
                  <button className="w-full flex items-center gap-3 px-4 py-3 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
                    <Lock className="w-5 h-5" />
                    Reset Password
                  </button>
                  {selectedTenantData.status === 'Suspended' ? (
                    <button className="w-full flex items-center gap-3 px-4 py-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors">
                      <Unlock className="w-5 h-5" />
                      Activate Account
                    </button>
                  ) : (
                    <button className="w-full flex items-center gap-3 px-4 py-3 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors">
                      <Lock className="w-5 h-5" />
                      Suspend Account
                    </button>
                  )}
                </div>
              </div>

              {/* User List */}
              <div>
                <h3 className="text-gray-900 mb-4">Team Members</h3>
                <div className="space-y-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="text-gray-900">User {i}</div>
                        <div className="text-gray-600">user{i}@{selectedTenantData.company.toLowerCase().replace(/\s/g, '')}.com</div>
                      </div>
                      <span className="text-gray-600">Admin</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Overlay */}
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setSelectedTenant(null)}
          />
        </>
      )}
    </div>
  );
}
