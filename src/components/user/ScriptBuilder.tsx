import React, { useState } from 'react';
import { Save, Plus, Edit, Trash2, Copy } from 'lucide-react';

export function ScriptBuilder() {
  const [selectedScript, setSelectedScript] = useState<number | null>(1);
  const [scriptContent, setScriptContent] = useState(`Hello {{name}}, this is {{agent_name}} from {{company}}.

I'm reaching out because we help businesses like yours improve their lead qualification process by 10x through AI-powered calling systems.

I noticed you're in the {{industry}} space. We've helped similar companies increase their conversion rates by 35% on average.

Would you be interested in learning more about how we can help {{company_name}} qualify more leads without adding headcount?`);

  const scripts = [
    { id: 1, name: 'Sales Pitch v2', lastEdited: '2 hours ago', campaigns: 3 },
    { id: 2, name: 'Follow-up Script', lastEdited: '1 day ago', campaigns: 2 },
    { id: 3, name: 'Product Intro', lastEdited: '3 days ago', campaigns: 1 },
    { id: 4, name: 'Initial Contact', lastEdited: '1 week ago', campaigns: 1 },
  ];

  const variables = [
    { name: '{{name}}', description: "Lead's first name" },
    { name: '{{company}}', description: 'Your company name' },
    { name: '{{company_name}}', description: "Lead's company" },
    { name: '{{product}}', description: 'Your product name' },
    { name: '{{agent_name}}', description: 'AI agent name' },
    { name: '{{industry}}', description: "Lead's industry" },
    { name: '{{phone}}', description: "Lead's phone number" },
    { name: '{{email}}', description: "Lead's email" },
  ];

  const insertVariable = (variable: string) => {
    setScriptContent(scriptContent + ' ' + variable);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-gray-900 mb-1">Script Builder</h1>
              <p className="text-gray-600">Create and manage your call scripts with variables</p>
            </div>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
              <Plus className="w-5 h-5" />
              New Script
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-12 gap-6">
          {/* Script List */}
          <div className="col-span-4">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-gray-900">Your Scripts</h2>
              </div>
              <div>
                {scripts.map((script) => (
                  <div
                    key={script.id}
                    onClick={() => setSelectedScript(script.id)}
                    className={`px-6 py-4 border-b border-gray-100 cursor-pointer transition-colors ${
                      selectedScript === script.id ? 'bg-blue-50 border-l-4 border-l-blue-600' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-gray-900">{script.name}</h3>
                      <div className="flex gap-1">
                        <button className="p-1 text-gray-400 hover:text-gray-600">
                          <Copy className="w-4 h-4" />
                        </button>
                        <button className="p-1 text-gray-400 hover:text-gray-600">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-1">Last edited {script.lastEdited}</p>
                    <p className="text-gray-500">Used in {script.campaigns} campaign{script.campaigns !== 1 ? 's' : ''}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Editor Panel */}
          <div className="col-span-8 space-y-6">
            {/* Script Editor */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                <h2 className="text-gray-900">Script Editor</h2>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                  <Save className="w-4 h-4" />
                  Save Script
                </button>
              </div>
              <div className="p-6">
                <div className="mb-4">
                  <label className="block text-gray-700 mb-2">Script Name</label>
                  <input
                    type="text"
                    defaultValue="Sales Pitch v2"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Script Content</label>
                  <textarea
                    value={scriptContent}
                    onChange={(e) => setScriptContent(e.target.value)}
                    rows={12}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono"
                    placeholder="Enter your script here..."
                  />
                  <p className="text-gray-500 mt-2">
                    Click on variables below to insert them into your script
                  </p>
                </div>
              </div>
            </div>

            {/* Variables Panel */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-gray-900">Available Variables</h2>
                <p className="text-gray-600 mt-1">Click to insert into your script</p>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-2 gap-3">
                  {variables.map((variable) => (
                    <button
                      key={variable.name}
                      onClick={() => insertVariable(variable.name)}
                      className="flex flex-col items-start p-4 border border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-left"
                    >
                      <code className="text-blue-600 mb-1">{variable.name}</code>
                      <span className="text-gray-600">{variable.description}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Preview */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-gray-900">Preview</h2>
                <p className="text-gray-600 mt-1">How your script will sound with sample data</p>
              </div>
              <div className="p-6">
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {scriptContent
                      .replace('{{name}}', 'Sarah')
                      .replace('{{agent_name}}', 'Alex')
                      .replace('{{company}}', 'AI Calling Platform')
                      .replace('{{company_name}}', 'TechCorp Inc')
                      .replace('{{industry}}', 'SaaS')
                      .replace('{{product}}', 'AI Voice Agent')
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
