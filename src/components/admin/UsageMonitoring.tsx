import React from 'react';
import { Activity, Phone, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

export function UsageMonitoring() {
  const activeCalls = [
    { id: 1, tenant: 'TechStartup Inc', lead: 'John Doe', duration: '2:34', status: 'In Progress' },
    { id: 2, tenant: 'SalesPro LLC', lead: 'Jane Smith', duration: '1:12', status: 'In Progress' },
    { id: 3, tenant: 'Enterprise Corp', lead: 'Bob Johnson', duration: '4:56', status: 'In Progress' },
    { id: 4, tenant: 'Call Champions', lead: 'Alice Williams', duration: '0:45', status: 'In Progress' },
  ];

  const errorLogs = [
    { id: 1, time: '14:32:15', tenant: 'TechStartup Inc', error: 'Call failed: Number unavailable', severity: 'Warning' },
    { id: 2, time: '14:28:42', tenant: 'SalesPro LLC', error: 'API timeout: 30s exceeded', severity: 'Error' },
    { id: 3, time: '14:15:20', tenant: 'Enterprise Corp', error: 'Voicemail detection failed', severity: 'Warning' },
    { id: 4, time: '13:58:33', tenant: 'MarketForce', error: 'Insufficient balance', severity: 'Critical' },
    { id: 5, time: '13:45:11', tenant: 'LeadGen Pro', error: 'Script parsing error', severity: 'Error' },
  ];

  const providers = [
    { name: 'VAPI', status: 'Operational', uptime: '99.9%', calls: 12534 },
    { name: 'Twilio', status: 'Operational', uptime: '99.8%', calls: 8923 },
    { name: 'Bland AI', status: 'Degraded', uptime: '97.2%', calls: 3456 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-gray-900 mb-1">Usage & Monitoring</h1>
          <p className="text-gray-600">Real-time platform monitoring and analytics</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Real-time Stats */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Phone className="w-5 h-5 text-green-600" />
              </div>
              <div className="text-gray-600">Active Calls</div>
            </div>
            <div className="text-3xl text-gray-900">47</div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-blue-600" />
              </div>
              <div className="text-gray-600">Calls/Hour</div>
            </div>
            <div className="text-3xl text-gray-900">1,234</div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-orange-600" />
              </div>
              <div className="text-gray-600">Avg Duration</div>
            </div>
            <div className="text-3xl text-gray-900">3:24</div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div className="text-gray-600">Errors (1h)</div>
            </div>
            <div className="text-3xl text-gray-900">23</div>
          </div>
        </div>

        {/* Calls Per Hour Chart */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-8">
          <h2 className="text-gray-900 mb-6">Call Volume (Last 24 Hours)</h2>
          <div className="h-64 flex items-end justify-between gap-1">
            {Array.from({ length: 24 }).map((_, index) => {
              const height = Math.random() * 80 + 20;
              return (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div 
                    className="w-full bg-purple-600 rounded-t transition-all hover:bg-purple-700"
                    style={{ height: `${height}%` }}
                  />
                  {index % 3 === 0 && (
                    <div className="text-xs text-gray-600">{index}:00</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* Active Calls */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-gray-900">Active Calls</h2>
              <p className="text-gray-600 mt-1">Currently in progress</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left px-6 py-3 text-gray-700">Tenant</th>
                    <th className="text-left px-6 py-3 text-gray-700">Lead</th>
                    <th className="text-left px-6 py-3 text-gray-700">Duration</th>
                    <th className="text-left px-6 py-3 text-gray-700">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {activeCalls.map((call) => (
                    <tr key={call.id} className="border-b border-gray-100">
                      <td className="px-6 py-3 text-gray-900">{call.tenant}</td>
                      <td className="px-6 py-3 text-gray-600">{call.lead}</td>
                      <td className="px-6 py-3 text-gray-600">{call.duration}</td>
                      <td className="px-6 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                          <span className="text-green-700">{call.status}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Provider Status */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-gray-900">Provider Status</h2>
              <p className="text-gray-600 mt-1">Voice API providers</p>
            </div>
            <div className="p-6 space-y-4">
              {providers.map((provider, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <h3 className="text-gray-900">{provider.name}</h3>
                      {provider.status === 'Operational' ? (
                        <span className="flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded-full">
                          <CheckCircle className="w-4 h-4" />
                          {provider.status}
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full">
                          <AlertTriangle className="w-4 h-4" />
                          {provider.status}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="text-gray-600">
                      Uptime: <span className="text-gray-900">{provider.uptime}</span>
                    </div>
                    <div className="text-gray-600">
                      Calls: <span className="text-gray-900">{provider.calls.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Error Logs */}
        <div className="mt-6 bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-gray-900">Error Logs</h2>
            <p className="text-gray-600 mt-1">Recent errors and warnings</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left px-6 py-4 text-gray-700">Time</th>
                  <th className="text-left px-6 py-4 text-gray-700">Tenant</th>
                  <th className="text-left px-6 py-4 text-gray-700">Error Message</th>
                  <th className="text-left px-6 py-4 text-gray-700">Severity</th>
                </tr>
              </thead>
              <tbody>
                {errorLogs.map((log) => (
                  <tr key={log.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-600">{log.time}</td>
                    <td className="px-6 py-4 text-gray-900">{log.tenant}</td>
                    <td className="px-6 py-4 text-gray-700">{log.error}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 rounded-full ${
                        log.severity === 'Critical'
                          ? 'bg-red-100 text-red-700'
                          : log.severity === 'Error'
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {log.severity}
                      </span>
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
