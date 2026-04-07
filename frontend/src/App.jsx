import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import ImageUpload from './components/ImageUpload';
import DetectionResults from './components/DetectionResults';
import Statistics from './components/Statistics';
import './index.css';

export default function App() {
  const [results, setResults] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <Toaster position="top-right" reverseOrder={false} />
      
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Main Container */}
      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-slate-700/30 sticky top-0 z-50 glass">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              {/* Logo Section */}
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl blur-lg opacity-75"></div>
                  <div className="relative bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-xl">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                </div>
                <div>
                  <h1 className="text-2xl font-bold gradient-text">Object Detection AI</h1>
                  <p className="text-xs text-slate-400">Real-time Computer Vision Platform</p>
                </div>
              </div>

              {/* Status Badge */}
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-xs font-medium text-green-400">System Online</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 py-12">
          <div className="space-y-12">
            {/* Upload Section */}
            <section>
              <ImageUpload onDetectionComplete={setResults} />
            </section>

            {/* Results Section */}
            {results && (
              <section className="animate-fade-in">
                <DetectionResults data={results} />
              </section>
            )}

            {/* Statistics Section */}
            <section>
              <Statistics />
            </section>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-700/30 glass mt-20">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {/* Product */}
              <div>
                <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                  <div className="w-1 h-4 bg-blue-500 rounded-full"></div>
                  Features
                </h3>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li className="hover:text-blue-400 cursor-pointer transition">🚀 Real-time Detection</li>
                  <li className="hover:text-blue-400 cursor-pointer transition">📊 Advanced Analytics</li>
                  <li className="hover:text-blue-400 cursor-pointer transition">⚡ Lightning Fast</li>
                </ul>
              </div>

              {/* Technology */}
              <div>
                <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                  <div className="w-1 h-4 bg-purple-500 rounded-full"></div>
                  Technology
                </h3>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li className="hover:text-purple-400 cursor-pointer transition">🤖 YOLOv8 AI Model</li>
                  <li className="hover:text-purple-400 cursor-pointer transition">⚙️ Django REST API</li>
                  <li className="hover:text-purple-400 cursor-pointer transition">🐳 Docker Ready</li>
                </ul>
              </div>

              {/* Status */}
              <div>
                <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                  <div className="w-1 h-4 bg-green-500 rounded-full"></div>
                  Status
                </h3>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    API: Operational
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    Database: Connected
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    Model: Ready
                  </li>
                </ul>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-slate-700/30 pt-8">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <p className="text-sm text-slate-400">
                  © 2024 Object Detection Platform. Built with React, Django & YOLOv8
                </p>
                <div className="flex items-center gap-4">
                  <a href="#" className="text-slate-400 hover:text-blue-400 transition text-sm">Docs</a>
                  <a href="#" className="text-slate-400 hover:text-blue-400 transition text-sm">API</a>
                  <a href="#" className="text-slate-400 hover:text-blue-400 transition text-sm">GitHub</a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
