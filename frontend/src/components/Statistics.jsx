import React, { useState, useEffect } from 'react';
import { detectAPI } from '../api';
import toast from 'react-hot-toast';

export default function Statistics() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
    const interval = setInterval(loadStats, 5000);
    return () => clearInterval(interval);
  }, []);

  const loadStats = async () => {
    try {
      const response = await detectAPI.getSummary();
      setStats(response.data);
    } catch (error) {
      console.error('Failed to load stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="glass-light rounded-2xl p-12 text-center">
        <div className="w-8 h-8 border-3 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
        <p className="text-slate-400">Loading statistics...</p>
      </div>
    );
  }

  const statCards = [
    {
      label: 'Total Sessions',
      value: stats?.total_sessions || 0,
      icon: '📊',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      textColor: 'text-blue-400',
      borderColor: 'border-blue-500/30'
    },
    {
      label: 'Total Detections',
      value: stats?.total_detections || 0,
      icon: '🎯',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
      textColor: 'text-green-400',
      borderColor: 'border-green-500/30'
    },
    {
      label: 'Avg Confidence',
      value: `${((stats?.average_confidence || 0) * 100).toFixed(1)}%`,
      icon: '⚡',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/10',
      textColor: 'text-purple-400',
      borderColor: 'border-purple-500/30'
    },
    {
      label: 'Avg Processing',
      value: `${(stats?.average_processing_time || 0).toFixed(2)}s`,
      icon: '⏱️',
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-500/10',
      textColor: 'text-orange-400',
      borderColor: 'border-orange-500/30'
    }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
          </svg>
        </div>
        <h2 className="text-3xl font-bold gradient-text">System Analytics</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, idx) => (
          <div
            key={idx}
            className={`glass-light rounded-xl p-6 border ${card.borderColor} hover-lift animate-slide-in`}
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className={`text-3xl ${card.bgColor} w-12 h-12 flex items-center justify-center rounded-lg`}>
                {card.icon}
              </div>
              <div className={`w-1 h-8 rounded-full bg-gradient-to-b ${card.color}`}></div>
            </div>

            {/* Label */}
            <p className="text-slate-400 text-sm font-medium mb-2">{card.label}</p>

            {/* Value */}
            <p className={`text-4xl font-bold ${card.textColor} mb-2`}>
              {card.value}
            </p>

            {/* Trend indicator */}
            <div className="flex items-center gap-2 text-xs">
              <span className={`w-2 h-2 rounded-full ${card.bgColor} border ${card.borderColor}`}></span>
              <span className="text-slate-500">Updated now</span>
            </div>
          </div>
        ))}
      </div>

      {/* Additional Info Card */}
      <div className="glass-light rounded-2xl p-6 border border-slate-700/30 hover-lift">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white mb-2">📈 Performance Status</h3>
            <p className="text-slate-400 text-sm">
              ✓ System running optimally • Real-time updates enabled • All services healthy
            </p>
          </div>
          <div className="w-12 h-12 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
