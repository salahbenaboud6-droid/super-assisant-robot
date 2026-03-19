import React, { useState } from 'react';
import { ArrowLeft, Save } from 'lucide-react';
import { MoodType } from '../types';

const moodOptions: { mood: MoodType; emoji: string; label: string; color: string }[] = [
  { mood: 'very_happy', emoji: '😄', label: 'Very Happy', color: 'bg-green-500' },
  { mood: 'happy', emoji: '🙂', label: 'Happy', color: 'bg-green-400' },
  { mood: 'neutral', emoji: '😐', label: 'Okay', color: 'bg-yellow-400' },
  { mood: 'sad', emoji: '😔', label: 'Sad', color: 'bg-orange-400' },
  { mood: 'very_sad', emoji: '😢', label: 'Very Sad', color: 'bg-red-500' },
];

export function PatientMood() {
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);
  const [notes, setNotes] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (!selectedMood) return;

    // In production: Save to backend
    console.log('Saving mood:', { mood: selectedMood, notes, timestamp: new Date() });
    
    setSaved(true);
    setTimeout(() => {
      window.location.href = '/patient';
    }, 1500);
  };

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
            <h1 className="text-3xl font-bold text-gray-900">Mood Check-In ❤️</h1>
            <p className="text-xl text-gray-600">How are you feeling today?</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        {saved ? (
          <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
            <div className="text-8xl mb-6">✅</div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Thank You!</h2>
            <p className="text-2xl text-gray-600">Your mood has been recorded</p>
          </div>
        ) : (
          <>
            {/* Mood Selection */}
            <div className="bg-white rounded-3xl shadow-lg p-8 mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Select Your Mood
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                {moodOptions.map((option) => (
                  <button
                    key={option.mood}
                    onClick={() => setSelectedMood(option.mood)}
                    className={`p-8 rounded-3xl border-4 transition transform hover:scale-105 ${
                      selectedMood === option.mood
                        ? `${option.color} border-gray-900 text-white shadow-xl scale-105`
                        : 'bg-gray-50 border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-6xl mb-4">{option.emoji}</div>
                    <p className={`text-xl font-bold ${
                      selectedMood === option.mood ? 'text-white' : 'text-gray-900'
                    }`}>
                      {option.label}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Notes */}
            {selectedMood && (
              <div className="bg-white rounded-3xl shadow-lg p-8 mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Want to share more?
                </h2>
                <p className="text-xl text-gray-600 mb-6">
                  Tell me what's on your mind (optional)
                </p>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="I'm feeling this way because..."
                  className="w-full h-48 px-6 py-4 text-2xl border-4 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-400 resize-none"
                  rows={4}
                />
              </div>
            )}

            {/* Save Button */}
            {selectedMood && (
              <button
                onClick={handleSave}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-8 rounded-3xl text-3xl font-bold hover:from-blue-600 hover:to-purple-700 transition transform hover:scale-105 shadow-lg flex items-center justify-center gap-4"
              >
                <Save className="w-10 h-10" />
                Save My Mood
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
