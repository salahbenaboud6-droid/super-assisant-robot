import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Activity, Heart, Pill, MessageSquare, Settings, LogOut, TrendingUp, AlertCircle } from 'lucide-react';
import { mockVitals, mockMoodEntries, mockMedications } from '../data/mockData';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function CaregiverHome() {
  const { user, logout } = useAuth();

  // Prepare chart data
  const vitalsChartData = mockVitals.slice(-7).map(vital => ({
    date: vital.timestamp.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    hr: vital.heartRate,
    bp: vital.bloodPressureSystolic,
  }));

  const moodChartData = mockMoodEntries.map(entry => ({
    date: entry.timestamp.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    score: entry.mood === 'very_happy' ? 5 : entry.mood === 'happy' ? 4 : entry.mood === 'neutral' ? 3 : entry.mood === 'sad' ? 2 : 1,
  }));

  const activeMeds = mockMedications.filter(m => m.isActive).length;
  const latestVital = mockVitals[mockVitals.length - 1];
  const latestMood = mockMoodEntries[mockMoodEntries.length - 1];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Caregiver Dashboard</h1>
              <p className="text-gray-600">Monitoring: Sarah Johnson</p>
            </div>
            <div className="flex gap-3">
              <a
                href="/caregiver/settings"
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition flex items-center gap-2"
              >
                <Settings className="w-4 h-4" />
                Settings
              </a>
              <button
                onClick={logout}
                className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Alert Banner */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-amber-900">Medication Reminder</h3>
            <p className="text-amber-800 text-sm">Patient's evening medication (Metformin) is due in 2 hours</p>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <Heart className="w-8 h-8 text-red-500" />
              <TrendingUp className="w-4 h-4 text-green-600" />
            </div>
            <p className="text-gray-600 text-sm">Heart Rate</p>
            <p className="text-3xl font-bold text-gray-900">{latestVital?.heartRate} <span className="text-lg text-gray-500">BPM</span></p>
            <p className="text-xs text-gray-500 mt-1">Last reading: {new Date().toLocaleTimeString()}</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <Activity className="w-8 h-8 text-blue-500" />
              <TrendingUp className="w-4 h-4 text-green-600" />
            </div>
            <p className="text-gray-600 text-sm">Blood Pressure</p>
            <p className="text-3xl font-bold text-gray-900">{latestVital?.bloodPressureSystolic}/{latestVital?.bloodPressureDiastolic}</p>
            <p className="text-xs text-gray-500 mt-1">mmHg - Normal range</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <Pill className="w-8 h-8 text-green-500" />
            </div>
            <p className="text-gray-600 text-sm">Active Medications</p>
            <p className="text-3xl font-bold text-gray-900">{activeMeds}</p>
            <p className="text-xs text-gray-500 mt-1">All on schedule</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <MessageSquare className="w-8 h-8 text-purple-500" />
            </div>
            <p className="text-gray-600 text-sm">Latest Mood</p>
            <p className="text-3xl font-bold text-gray-900">
              {latestMood?.mood === 'very_happy' ? '😄' : 
               latestMood?.mood === 'happy' ? '🙂' : 
               latestMood?.mood === 'neutral' ? '😐' : 
               latestMood?.mood === 'sad' ? '😔' : '😢'}
            </p>
            <p className="text-xs text-gray-500 mt-1 capitalize">{latestMood?.mood.replace('_', ' ')}</p>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Vitals Trend */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Vital Signs Trend (7 Days)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={vitalsChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" style={{ fontSize: '12px' }} />
                <YAxis style={{ fontSize: '12px' }} />
                <Tooltip />
                <Line type="monotone" dataKey="hr" stroke="#ef4444" name="Heart Rate" strokeWidth={2} />
                <Line type="monotone" dataKey="bp" stroke="#3b82f6" name="BP Systolic" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Mood Trend */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Mood Trend (7 Days)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={moodChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" style={{ fontSize: '12px' }} />
                <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} style={{ fontSize: '12px' }} />
                <Tooltip />
                <Area type="monotone" dataKey="score" stroke="#8b5cf6" fill="#c4b5fd" name="Mood Score" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity & Medication List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Medication Schedule */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Medication Schedule</h3>
            <div className="space-y-3">
              {mockMedications.filter(m => m.isActive).map(med => (
                <div key={med.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-semibold text-gray-900">{med.name}</p>
                    <p className="text-sm text-gray-600">{med.dosage} • {med.frequency}</p>
                    <p className="text-xs text-gray-500">Next: {med.times[0]}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                    med.lastTaken && (Date.now() - med.lastTaken.getTime()) < 7200000
                      ? 'bg-green-100 text-green-700'
                      : 'bg-amber-100 text-amber-700'
                  }`}>
                    {med.lastTaken && (Date.now() - med.lastTaken.getTime()) < 7200000 ? 'Taken' : 'Pending'}
                  </div>
                </div>
              ))}
            </div>
            <a href="/caregiver/medications" className="block mt-4 text-center text-blue-600 hover:text-blue-700 font-medium text-sm">
              View All Medications →
            </a>
          </div>

          {/* Recent Activity Log */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex gap-3 pb-3 border-b">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">Medication taken: Metformin</p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
              </div>
              <div className="flex gap-3 pb-3 border-b">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">Mood check-in completed</p>
                  <p className="text-xs text-gray-500">5 hours ago</p>
                </div>
              </div>
              <div className="flex gap-3 pb-3 border-b">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">Chat session with robot</p>
                  <p className="text-xs text-gray-500">8 hours ago</p>
                </div>
              </div>
              <div className="flex gap-3 pb-3">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">Vitals recorded (BLE device)</p>
                  <p className="text-xs text-gray-500">10 hours ago</p>
                </div>
              </div>
            </div>
            <a href="/caregiver/activity" className="block mt-4 text-center text-blue-600 hover:text-blue-700 font-medium text-sm">
              View Full Activity Log →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
