import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { MessageCircle, Pill, Heart, Bot, Shield, Moon, Sun, LogOut, Settings } from 'lucide-react';
import { mockRobotStatus } from '../data/mockData';

export function PatientHome() {
  const { user, logout } = useAuth();
  const [robotStatus, setRobotStatus] = useState(mockRobotStatus);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleSummonRobot = () => {
    // In production: Send MQTT command to robot
    alert('🤖 Robot is on the way to you!');
  };

  const handleTogglePrivacy = () => {
    setRobotStatus(prev => ({
      ...prev,
      privacyMode: !prev.privacyMode
    }));
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-purple-50'}`}>
      {/* Header */}
      <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-md`}>
        <div className="max-w-4xl mx-auto px-6 py-6 flex justify-between items-center">
          <div>
            <h1 className={`text-4xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Hello, {user?.name?.split(' ')[0]}! 👋
            </h1>
            <p className={`text-2xl mt-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              How can I help you today?
            </p>
          </div>
          <div className="flex gap-3">
            <a
              href="/patient/settings"
              className={`p-4 rounded-xl ${isDarkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-700'} hover:scale-105 transition`}
            >
              <Settings className="w-8 h-8" />
            </a>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-4 rounded-xl ${isDarkMode ? 'bg-gray-700 text-yellow-400' : 'bg-gray-100 text-gray-700'} hover:scale-105 transition`}
            >
              {isDarkMode ? <Sun className="w-8 h-8" /> : <Moon className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Robot Status Card */}
        <div className={`${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'} rounded-3xl shadow-lg p-8 mb-8 border-4 ${robotStatus.privacyMode ? 'border-orange-400' : 'border-green-400'}`}>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 rounded-full ${robotStatus.isOnline ? 'bg-green-100' : 'bg-gray-100'} flex items-center justify-center`}>
                <Bot className={`w-10 h-10 ${robotStatus.isOnline ? 'text-green-600' : 'text-gray-400'}`} />
              </div>
              <div>
                <h3 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  Robot Status
                </h3>
                <p className={`text-2xl ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {robotStatus.isOnline ? '🟢 Online' : '🔴 Offline'} • {robotStatus.location}
                </p>
              </div>
            </div>
            <div className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              🔋 {robotStatus.batteryLevel}%
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={handleSummonRobot}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-6 rounded-2xl text-2xl font-bold hover:from-blue-600 hover:to-purple-700 transition transform hover:scale-105 shadow-lg"
            >
              📍 Call Robot to Me
            </button>
            <button
              onClick={handleTogglePrivacy}
              className={`${robotStatus.privacyMode ? 'bg-orange-500' : 'bg-gray-300'} text-white py-6 rounded-2xl text-2xl font-bold hover:opacity-90 transition transform hover:scale-105 shadow-lg flex items-center justify-center gap-3`}
            >
              <Shield className="w-8 h-8" />
              {robotStatus.privacyMode ? 'Privacy ON' : 'Privacy OFF'}
            </button>
          </div>
        </div>

        {/* Main Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Chat with Robot */}
          <a
            href="/patient/chat"
            className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-3xl shadow-lg p-8 hover:shadow-xl transition transform hover:scale-105 group block`}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center group-hover:bg-blue-200 transition">
                <MessageCircle className="w-10 h-10 text-blue-600" />
              </div>
              <h2 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Talk to Robot
              </h2>
            </div>
            <p className={`text-2xl ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Have a conversation and share how you're feeling
            </p>
          </a>

          {/* Mood Check-in */}
          <a
            href="/patient/mood"
            className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-3xl shadow-lg p-8 hover:shadow-xl transition transform hover:scale-105 group block`}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-pink-100 rounded-2xl flex items-center justify-center group-hover:bg-pink-200 transition">
                <Heart className="w-10 h-10 text-pink-600" />
              </div>
              <h2 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Mood Check-In
              </h2>
            </div>
            <p className={`text-2xl ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Tell me how you're feeling today
            </p>
          </a>

          {/* My Medications */}
          <a
            href="/patient/medications"
            className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-3xl shadow-lg p-8 hover:shadow-xl transition transform hover:scale-105 group block`}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center group-hover:bg-green-200 transition">
                <Pill className="w-10 h-10 text-green-600" />
              </div>
              <h2 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                My Medications
              </h2>
            </div>
            <p className={`text-2xl ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              View your medication schedule
            </p>
          </a>

          {/* Health Stats */}
          <a
            href="/patient/vitals"
            className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-3xl shadow-lg p-8 hover:shadow-xl transition transform hover:scale-105 group block`}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center group-hover:bg-purple-200 transition">
                <Heart className="w-10 h-10 text-purple-600" />
              </div>
              <h2 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Health Stats
              </h2>
            </div>
            <p className={`text-2xl ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              See your heart rate and vitals
            </p>
          </a>
        </div>
      </div>
    </div>
  );
}