import React from 'react';
import { ArrowLeft, Pill, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { mockMedications } from '../data/mockData';

export function PatientMedications() {
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinutes = now.getMinutes();
  const currentTime = `${String(currentHour).padStart(2, '0')}:${String(currentMinutes).padStart(2, '0')}`;

  const isTimeDue = (medTime: string) => {
    const [medHour, medMinutes] = medTime.split(':').map(Number);
    const medTimeInMinutes = medHour * 60 + medMinutes;
    const currentTimeInMinutes = currentHour * 60 + currentMinutes;
    
    // Consider medication due within 30 minutes before or after scheduled time
    return Math.abs(currentTimeInMinutes - medTimeInMinutes) <= 30;
  };

  const handleTakeMedication = (medName: string) => {
    alert(`✅ Marked "${medName}" as taken!\n\nRobot will remind you about your next dose.`);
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
            <h1 className="text-3xl font-bold text-gray-900">My Medications 💊</h1>
            <p className="text-xl text-gray-600">Current time: {now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="space-y-6">
          {mockMedications.filter(m => m.isActive).map((med) => {
            const isDue = med.times.some(time => isTimeDue(time));
            const recentlyTaken = med.lastTaken && (Date.now() - med.lastTaken.getTime()) < 7200000; // Within 2 hours

            return (
              <div
                key={med.id}
                className={`bg-white rounded-3xl shadow-lg p-8 border-4 ${
                  isDue ? 'border-orange-400' : 'border-transparent'
                }`}
              >
                <div className="flex items-start gap-6">
                  {/* Icon */}
                  <div className={`w-20 h-20 rounded-2xl flex items-center justify-center ${
                    recentlyTaken ? 'bg-green-100' : isDue ? 'bg-orange-100' : 'bg-blue-100'
                  }`}>
                    <Pill className={`w-12 h-12 ${
                      recentlyTaken ? 'text-green-600' : isDue ? 'text-orange-600' : 'text-blue-600'
                    }`} />
                  </div>

                  {/* Details */}
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold text-gray-900 mb-2">{med.name}</h3>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl text-gray-600">💊 {med.dosage}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock className="w-6 h-6 text-gray-500" />
                        <span className="text-2xl text-gray-600">{med.frequency}</span>
                      </div>
                      <div className="flex items-center gap-3 flex-wrap">
                        {med.times.map((time, idx) => (
                          <span
                            key={idx}
                            className={`px-4 py-2 rounded-xl text-xl font-medium ${
                              isTimeDue(time)
                                ? 'bg-orange-100 text-orange-700'
                                : 'bg-gray-100 text-gray-700'
                            }`}
                          >
                            {time}
                          </span>
                        ))}
                      </div>
                      {med.instructions && (
                        <p className="text-xl text-gray-600 mt-3">
                          ℹ️ {med.instructions}
                        </p>
                      )}
                    </div>

                    {/* Status */}
                    <div className="mt-6">
                      {recentlyTaken ? (
                        <div className="flex items-center gap-3 text-green-700 text-xl">
                          <CheckCircle className="w-8 h-8" />
                          <span className="font-medium">✅ Taken recently</span>
                        </div>
                      ) : isDue ? (
                        <div className="flex flex-col gap-4">
                          <div className="flex items-center gap-3 text-orange-700 text-xl">
                            <AlertCircle className="w-8 h-8" />
                            <span className="font-medium">⏰ Time to take this medication!</span>
                          </div>
                          <button
                            onClick={() => handleTakeMedication(med.name)}
                            className="bg-gradient-to-r from-green-500 to-green-600 text-white py-4 px-8 rounded-2xl text-2xl font-bold hover:from-green-600 hover:to-green-700 transition transform hover:scale-105 shadow-lg"
                          >
                            Mark as Taken
                          </button>
                        </div>
                      ) : (
                        <div className="text-gray-500 text-xl">
                          Next dose: {med.times.find(t => t > currentTime) || med.times[0]}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Help Text */}
        <div className="bg-blue-50 border-4 border-blue-200 rounded-3xl p-8 mt-8">
          <h3 className="text-2xl font-bold text-blue-900 mb-3">💡 Need Help?</h3>
          <p className="text-xl text-blue-800">
            Robot will remind you when it's time to take your medications. You can also ask me about any medication by talking to me!
          </p>
        </div>
      </div>
    </div>
  );
}
