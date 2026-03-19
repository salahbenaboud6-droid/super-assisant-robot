import React, { useState } from 'react';
import { ArrowLeft, Globe, Moon, Sun, BarChart3, MessageSquare, LogOut, Check, Bell, Shield } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
];

export function CaregiverSettings() {
  const { user, logout } = useAuth();
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [selectedTheme, setSelectedTheme] = useState('light');
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [notifications, setNotifications] = useState({
    medicationReminders: true,
    vitalAlerts: true,
    moodChanges: true,
    activityUpdates: false,
  });

  const handleSubmitFeedback = () => {
    if (!feedbackText.trim()) return;
    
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
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowFeedback(false)}
                className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
              >
                <ArrowLeft className="w-5 h-5 text-gray-700" />
              </button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Send Feedback</h1>
                <p className="text-sm text-gray-600">Help us improve the caregiver experience</p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-6 py-6">
          {feedbackSubmitted ? (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <div className="text-6xl mb-4">✅</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h2>
              <p className="text-gray-600">Your feedback has been submitted</p>
            </div>
          ) : (
            <>
              <div className="bg-white rounded-lg shadow p-6 mb-4">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Share your thoughts</h2>
                <textarea
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder="Tell us about your experience, suggestions for improvement, or report issues..."
                  className="w-full h-48 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  rows={6}
                />
              </div>

              <button
                onClick={handleSubmitFeedback}
                disabled={!feedbackText.trim()}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <MessageSquare className="w-5 h-5" />
                Submit Feedback
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <a
                href="/caregiver"
                className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
              >
                <ArrowLeft className="w-5 h-5 text-gray-700" />
              </a>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Settings</h1>
                <p className="text-sm text-gray-600">Manage your preferences</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-6 space-y-6">
        {/* Language Selection */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-4">
            <Globe className="w-5 h-5 text-blue-600" />
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Language</h2>
              <p className="text-sm text-gray-600">Select your preferred language</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setSelectedLanguage(lang.code)}
                className={`p-4 rounded-lg border-2 transition ${
                  selectedLanguage === lang.code
                    ? 'bg-blue-50 border-blue-500 text-blue-900'
                    : 'bg-white border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-2xl mb-1">{lang.flag}</div>
                <p className={`text-sm font-medium ${
                  selectedLanguage === lang.code ? 'text-blue-900' : 'text-gray-900'
                }`}>
                  {lang.name}
                </p>
                {selectedLanguage === lang.code && (
                  <Check className="w-4 h-4 mx-auto mt-1 text-blue-600" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Theme Selection */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-4">
            <Moon className="w-5 h-5 text-purple-600" />
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Theme</h2>
              <p className="text-sm text-gray-600">Choose your display preference</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => setSelectedTheme('light')}
              className={`p-4 rounded-lg border-2 transition ${
                selectedTheme === 'light'
                  ? 'bg-blue-50 border-blue-500'
                  : 'bg-white border-gray-200 hover:border-gray-300'
              }`}
            >
              <Sun className="w-6 h-6 mx-auto mb-2 text-yellow-500" />
              <p className="text-sm font-medium">Light</p>
            </button>
            <button
              onClick={() => setSelectedTheme('dark')}
              className={`p-4 rounded-lg border-2 transition ${
                selectedTheme === 'dark'
                  ? 'bg-blue-50 border-blue-500'
                  : 'bg-white border-gray-200 hover:border-gray-300'
              }`}
            >
              <Moon className="w-6 h-6 mx-auto mb-2 text-gray-700" />
              <p className="text-sm font-medium">Dark</p>
            </button>
            <button
              onClick={() => setSelectedTheme('auto')}
              className={`p-4 rounded-lg border-2 transition ${
                selectedTheme === 'auto'
                  ? 'bg-blue-50 border-blue-500'
                  : 'bg-white border-gray-200 hover:border-gray-300'
              }`}
            >
              <Shield className="w-6 h-6 mx-auto mb-2 text-blue-600" />
              <p className="text-sm font-medium">Auto</p>
            </button>
          </div>
        </div>

        {/* Notification Preferences */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-5 h-5 text-orange-600" />
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>
              <p className="text-sm text-gray-600">Manage alert preferences</p>
            </div>
          </div>

          <div className="space-y-3">
            {Object.entries(notifications).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium text-gray-900 capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </span>
                <button
                  onClick={() => setNotifications(prev => ({ ...prev, [key]: !value }))}
                  className={`relative w-12 h-6 rounded-full transition ${
                    value ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition transform ${
                      value ? 'translate-x-6' : ''
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <a
            href="/caregiver/stats"
            className="bg-white rounded-lg shadow p-6 hover:shadow-md transition group"
          >
            <BarChart3 className="w-8 h-8 text-green-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-1">View Stats</h3>
            <p className="text-sm text-gray-600">Detailed analytics</p>
          </a>

          <button
            onClick={() => setShowFeedback(true)}
            className="bg-white rounded-lg shadow p-6 hover:shadow-md transition group text-left"
          >
            <MessageSquare className="w-8 h-8 text-orange-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-1">Feedback</h3>
            <p className="text-sm text-gray-600">Share your thoughts</p>
          </button>
        </div>

        {/* Account Info */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Account Information</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center pb-3 border-b">
              <span className="text-sm text-gray-600">Name</span>
              <span className="text-sm font-medium text-gray-900">{user?.name}</span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b">
              <span className="text-sm text-gray-600">Email</span>
              <span className="text-sm font-medium text-gray-900">{user?.email}</span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b">
              <span className="text-sm text-gray-600">Role</span>
              <span className="text-sm font-medium text-blue-600 capitalize">{user?.role}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Monitoring</span>
              <span className="text-sm font-medium text-gray-900">Sarah Johnson</span>
            </div>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={logout}
          className="w-full bg-red-600 text-white py-3 rounded-lg font-medium hover:bg-red-700 transition flex items-center justify-center gap-2"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </div>
  );
}
