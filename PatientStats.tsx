import React from 'react';
import { ArrowLeft, Heart, Smile, Pill, MessageCircle, TrendingUp, Award } from 'lucide-react';
import { mockVitals, mockMoodEntries, mockMedications, mockChatMessages } from '../data/mockData';

export function PatientStats() {
  // Calculate stats
  const totalMoodCheckins = mockMoodEntries.length;
  const happyMoods = mockMoodEntries.filter(m => m.mood === 'happy' || m.mood === 'very_happy').length;
  const moodScore = Math.round((happyMoods / totalMoodCheckins) * 100);

  const medicationsTaken = mockMedications.filter(m => m.lastTaken).length;
  const medicationCompliance = Math.round((medicationsTaken / mockMedications.length) * 100);

  const conversationsThisWeek = mockChatMessages.length;
  
  const avgHeartRate = Math.round(
    mockVitals.reduce((acc, v) => acc + (v.heartRate || 0), 0) / mockVitals.length
  );

  const achievements = [
    { id: 1, title: '7 Day Streak', emoji: '🔥', description: 'Checked mood every day', unlocked: true },
    { id: 2, title: 'Health Champion', emoji: '💪', description: 'All medications on time', unlocked: true },
    { id: 3, title: 'Chatty Friend', emoji: '💬', description: '50+ conversations', unlocked: false },
    { id: 4, title: 'Vital Master', emoji: '❤️', description: 'Tracked vitals daily', unlocked: true },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="max-w-4xl mx-auto px-6 py-6 flex items-center gap-4">
          <a
            href="/patient/settings"
            className="p-3 bg-gray-100 rounded-xl hover:bg-gray-200 transition"
          >
            <ArrowLeft className="w-8 h-8 text-gray-700" />
          </a>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Stats 📊</h1>
            <p className="text-xl text-gray-600">Your health journey summary</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Main Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Mood Score */}
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-pink-100 rounded-2xl flex items-center justify-center">
                <Smile className="w-10 h-10 text-pink-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Happiness Score</h3>
                <p className="text-lg text-gray-600">Last 7 days</p>
              </div>
            </div>
            <div className="flex items-end gap-3 mb-4">
              <p className="text-7xl font-bold text-pink-600">{moodScore}%</p>
              <TrendingUp className="w-10 h-10 text-green-500 mb-3" />
            </div>
            <p className="text-2xl text-gray-600">
              {totalMoodCheckins} check-ins completed
            </p>
          </div>

          {/* Heart Rate */}
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center">
                <Heart className="w-10 h-10 text-red-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Avg Heart Rate</h3>
                <p className="text-lg text-gray-600">Last 14 days</p>
              </div>
            </div>
            <div className="flex items-end gap-3 mb-4">
              <p className="text-7xl font-bold text-red-600">{avgHeartRate}</p>
              <span className="text-3xl text-gray-600 mb-3">BPM</span>
            </div>
            <div className="bg-green-50 border-2 border-green-200 rounded-xl p-3">
              <p className="text-xl text-green-800">✅ Excellent range</p>
            </div>
          </div>

          {/* Medication */}
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center">
                <Pill className="w-10 h-10 text-green-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Medication</h3>
                <p className="text-lg text-gray-600">Adherence rate</p>
              </div>
            </div>
            <div className="flex items-end gap-3 mb-4">
              <p className="text-7xl font-bold text-green-600">{medicationCompliance}%</p>
              <TrendingUp className="w-10 h-10 text-green-500 mb-3" />
            </div>
            <p className="text-2xl text-gray-600">
              Great job staying on schedule!
            </p>
          </div>

          {/* Conversations */}
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center">
                <MessageCircle className="w-10 h-10 text-blue-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Conversations</h3>
                <p className="text-lg text-gray-600">This week</p>
              </div>
            </div>
            <div className="flex items-end gap-3 mb-4">
              <p className="text-7xl font-bold text-blue-600">{conversationsThisWeek}</p>
            </div>
            <p className="text-2xl text-gray-600">
              You've been very active!
            </p>
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-white rounded-3xl shadow-lg p-8 mb-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center">
              <Award className="w-10 h-10 text-yellow-600" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Achievements</h2>
              <p className="text-xl text-gray-600">Your milestones</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`p-6 rounded-2xl border-4 ${
                  achievement.unlocked
                    ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-300'
                    : 'bg-gray-50 border-gray-200 opacity-60'
                }`}
              >
                <div className="text-6xl mb-3">{achievement.emoji}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {achievement.title}
                </h3>
                <p className="text-xl text-gray-600">{achievement.description}</p>
                {achievement.unlocked && (
                  <div className="mt-3 inline-block px-4 py-2 bg-green-100 text-green-700 rounded-xl text-lg font-medium">
                    ✅ Unlocked
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Summary */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl shadow-lg p-8 text-white">
          <h2 className="text-3xl font-bold mb-4">🎉 This Week's Summary</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xl opacity-90">Mood Check-ins</p>
              <p className="text-4xl font-bold">{totalMoodCheckins}</p>
            </div>
            <div>
              <p className="text-xl opacity-90">Medications</p>
              <p className="text-4xl font-bold">{medicationsTaken}/{mockMedications.length}</p>
            </div>
            <div>
              <p className="text-xl opacity-90">Conversations</p>
              <p className="text-4xl font-bold">{conversationsThisWeek}</p>
            </div>
            <div>
              <p className="text-xl opacity-90">Vitals Logged</p>
              <p className="text-4xl font-bold">{mockVitals.length}</p>
            </div>
          </div>
          <p className="text-2xl mt-6 opacity-90">
            Keep up the amazing work! 🌟
          </p>
        </div>
      </div>
    </div>
  );
}
