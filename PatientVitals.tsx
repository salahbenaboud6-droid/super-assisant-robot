import React from 'react';
import { ArrowLeft, Heart, Activity, Droplet, Thermometer } from 'lucide-react';
import { mockVitals } from '../data/mockData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function PatientVitals() {
  const latestVital = mockVitals[mockVitals.length - 1];
  
  const chartData = mockVitals.slice(-7).map(vital => ({
    date: vital.timestamp.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    hr: vital.heartRate,
    temp: vital.temperature,
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="max-w-4xl mx-auto px-6 py-6 flex items-center gap-4">
          <a
            href="/patient"
            className="p-3 bg-gray-100 rounded-xl hover:bg-gray-200 transition"
          >
            <ArrowLeft className="w-8 h-8 text-gray-700" />
          </a>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Health Stats 📊</h1>
            <p className="text-xl text-gray-600">Latest readings from today</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Current Vitals */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Heart Rate */}
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center">
                <Heart className="w-10 h-10 text-red-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Heart Rate</h3>
                <p className="text-lg text-gray-600">Current reading</p>
              </div>
            </div>
            <p className="text-6xl font-bold text-gray-900 mb-2">
              {latestVital?.heartRate}
            </p>
            <p className="text-2xl text-gray-600">beats per minute</p>
            <div className="mt-6 bg-green-50 border-2 border-green-200 rounded-xl p-4">
              <p className="text-xl text-green-800">✅ Normal range</p>
            </div>
          </div>

          {/* Blood Pressure */}
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center">
                <Activity className="w-10 h-10 text-blue-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Blood Pressure</h3>
                <p className="text-lg text-gray-600">Current reading</p>
              </div>
            </div>
            <p className="text-6xl font-bold text-gray-900 mb-2">
              {latestVital?.bloodPressureSystolic}/{latestVital?.bloodPressureDiastolic}
            </p>
            <p className="text-2xl text-gray-600">mmHg</p>
            <div className="mt-6 bg-green-50 border-2 border-green-200 rounded-xl p-4">
              <p className="text-xl text-green-800">✅ Normal range</p>
            </div>
          </div>

          {/* Oxygen Saturation */}
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center">
                <Droplet className="w-10 h-10 text-purple-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Oxygen Level</h3>
                <p className="text-lg text-gray-600">Current reading</p>
              </div>
            </div>
            <p className="text-6xl font-bold text-gray-900 mb-2">
              {latestVital?.oxygenSaturation}%
            </p>
            <p className="text-2xl text-gray-600">saturation</p>
            <div className="mt-6 bg-green-50 border-2 border-green-200 rounded-xl p-4">
              <p className="text-xl text-green-800">✅ Excellent</p>
            </div>
          </div>

          {/* Temperature */}
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center">
                <Thermometer className="w-10 h-10 text-orange-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Temperature</h3>
                <p className="text-lg text-gray-600">Current reading</p>
              </div>
            </div>
            <p className="text-6xl font-bold text-gray-900 mb-2">
              {latestVital?.temperature?.toFixed(1)}°
            </p>
            <p className="text-2xl text-gray-600">Celsius</p>
            <div className="mt-6 bg-green-50 border-2 border-green-200 rounded-xl p-4">
              <p className="text-xl text-green-800">✅ Normal</p>
            </div>
          </div>
        </div>

        {/* Heart Rate Trend */}
        <div className="bg-white rounded-3xl shadow-lg p-8 mb-8">
          <h3 className="text-3xl font-bold text-gray-900 mb-6">Heart Rate Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" style={{ fontSize: '16px' }} />
              <YAxis style={{ fontSize: '16px' }} />
              <Tooltip 
                contentStyle={{ fontSize: '18px', padding: '12px', borderRadius: '8px' }}
              />
              <Line 
                type="monotone" 
                dataKey="hr" 
                stroke="#ef4444" 
                strokeWidth={3} 
                name="Heart Rate"
                dot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Info Card */}
        <div className="bg-blue-50 border-4 border-blue-200 rounded-3xl p-8">
          <h3 className="text-2xl font-bold text-blue-900 mb-3">📱 Connected Devices</h3>
          <p className="text-xl text-blue-800 mb-4">
            Your vitals are automatically tracked by:
          </p>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-xl text-blue-900">Smart Watch (BLE Connected)</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-xl text-blue-900">Blood Pressure Monitor</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
