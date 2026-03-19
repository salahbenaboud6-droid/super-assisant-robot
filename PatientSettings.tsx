import React, { useState } from 'react';
import { ArrowLeft, Globe, Moon, Sun, BarChart3, MessageSquare, LogOut, Check } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
];

const themes = [
  { id: 'light', name: 'Light Mode', icon: Sun, color: 'bg-yellow-100' },
  { id: 'dark', name: 'Dark Mode', icon: Moon, color: 'bg-gray-800' },
  { id: 'high-contrast', name: 'High Contrast', icon: Sun, color: 'bg-black' },
];

export function PatientSettings() {
  const { user, logout } = useAuth();
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [selectedTheme, setSelectedTheme] = useState('light');
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const handleSubmitFeedback = () => {
    if (!feedbackText.trim()) return;
    
    // In production: Send to backend
    console.log('Feedback submitted:', feedbackText);
    setFeedbackSubmitted(true);
    
    setTimeout(() => {
      setShowFeedback(false);
      setFeedbackText('');
      setFeedbackSubmitted(false);
    }, 2000);
  };

  if (showFeedback) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="bg-white shadow-md">
          <div className="max-w-4xl mx-auto px-6 py-6 flex items-center gap-4">
            <button
              onClick={() => setShowFeedback(false)}
              className="p-3 bg-gray-100 rounded-xl hover:bg-gray-200 transition"
            >
              <ArrowLeft className="w-8 h-8 text-gray-700" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Send Feedback 💬</h1>
              <p className="text-xl text-gray-600">Tell us how we can improve</p>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-6 py-8">
          {feedbackSubmitted ? (
            <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
              <div className="text-8xl mb-6">✅</div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Thank You!</h2>
              <p className="text-2xl text-gray-600">Your feedback helps us improve</p>
            </div>
          ) : (
            <>
              <div className="bg-white rounded-3xl shadow-lg p-8 mb-6">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">How can we help you better?</h2>
                <textarea
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder="Share your thoughts, suggestions, or report issues..."
                  className="w-full h-64 px-6 py-4 text-2xl border-4 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-400 resize-none"
                  rows={6}
                />
              </div>

              <button
                onClick={handleSubmitFeedback}
                disabled={!feedbackText.trim()}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-8 rounded-3xl text-3xl font-bold hover:from-blue-600 hover:to-purple-700 transition transform hover:scale-105 shadow-lg flex items-center justify-center gap-4 disabled:opacity-50 disabled:hover:scale-100"
              >
                <MessageSquare className="w-10 h-10" />
                Send Feedback
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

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
            <h1 className="text-3xl font-bold text-gray-900">Settings ⚙️</h1>
            <p className="text-xl text-gray-600">Customize your experience</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-8 space-y-6">
        {/* Language Selection */}
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center">
              <Globe className="w-10 h-10 text-blue-600" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Language</h2>
              <p className="text-xl text-gray-600">Choose your preferred language</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setSelectedLanguage(lang.code)}
                className={`p-6 rounded-2xl border-4 transition transform hover:scale-105 ${
                  selectedLanguage === lang.code
                    ? 'bg-blue-500 border-blue-700 text-white shadow-lg'
                    : 'bg-gray-50 border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-4xl mb-2">{lang.flag}</div>
                <p className={`text-xl font-bold ${
                  selectedLanguage === lang.code ? 'text-white' : 'text-gray-900'
                }`}>
                  {lang.name}
                </p>
                {selectedLanguage === lang.code && (
                  <Check className="w-6 h-6 mx-auto mt-2" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Theme Selection */}
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center">
              <Moon className="w-10 h-10 text-purple-600" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Display Theme</h2>
              <p className="text-xl text-gray-600">Choose how you see the app</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {themes.map((theme) => {
              const Icon = theme.icon;
              return (
                <button
                  key={theme.id}
                  onClick={() => setSelectedTheme(theme.id)}
                  className={`p-6 rounded-2xl border-4 transition transform hover:scale-105 ${
                    selectedTheme === theme.id
                      ? 'bg-purple-500 border-purple-700 text-white shadow-lg'
                      : 'bg-gray-50 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className={`w-12 h-12 ${theme.color} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                    <Icon className={`w-8 h-8 ${theme.id === 'high-contrast' ? 'text-white' : 'text-gray-700'}`} />
                  </div>
                  <p className={`text-2xl font-bold ${
                    selectedTheme === theme.id ? 'text-white' : 'text-gray-900'
                  }`}>
                    {theme.name}
                  </p>
                  {selectedTheme === theme.id && (
                    <Check className="w-6 h-6 mx-auto mt-2" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* My Stats */}
          <a
            href="/patient/stats"
            className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-xl transition transform hover:scale-105 group"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center group-hover:bg-green-200 transition">
                <BarChart3 className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">My Stats</h2>
            </div>
            <p className="text-2xl text-gray-600">
              View your health summary and progress
            </p>
          </a>

          {/* Send Feedback */}
          <button
            onClick={() => setShowFeedback(true)}
            className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-xl transition transform hover:scale-105 group text-left"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center group-hover:bg-orange-200 transition">
                <MessageSquare className="w-10 h-10 text-orange-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">Feedback</h2>
            </div>
            <p className="text-2xl text-gray-600">
              Help us improve your experience
            </p>
          </button>
        </div>

        {/* Account Info */}
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Account</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b-2">
              <span className="text-2xl text-gray-600">Name</span>
              <span className="text-2xl font-bold text-gray-900">{user?.name}</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b-2">
              <span className="text-2xl text-gray-600">Email</span>
              <span className="text-2xl font-bold text-gray-900">{user?.email}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-2xl text-gray-600">Role</span>
              <span className="text-2xl font-bold text-blue-600 capitalize">{user?.role}</span>
            </div>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={logout}
          className="w-full bg-red-500 text-white py-8 rounded-3xl text-3xl font-bold hover:bg-red-600 transition transform hover:scale-105 shadow-lg flex items-center justify-center gap-4"
        >
          <LogOut className="w-10 h-10" />
          Sign Out
        </button>
      </div>
    </div>
  );
}
