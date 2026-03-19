import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, Mic, MicOff } from 'lucide-react';
import { mockChatMessages } from '../data/mockData';
import { ChatMessage } from '../types';

export function PatientChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(mockChatMessages);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;

    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      content: inputText,
      timestamp: new Date(),
    };

    setMessages([...messages, newMessage]);
    setInputText('');

    // Simulate robot response
    setTimeout(() => {
      const responses = [
        "I understand how you feel. Tell me more about that.",
        "That's interesting! How does that make you feel?",
        "I'm here for you. Would you like to talk about something else?",
        "Thank you for sharing that with me. Your feelings are valid.",
      ];
      
      const robotResponse: ChatMessage = {
        id: `msg-${Date.now()}-robot`,
        sender: 'robot',
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, robotResponse]);
    }, 1500);
  };

  const handleVoiceInput = () => {
    setIsListening(!isListening);
    // In production: Integrate Web Speech API or external speech recognition
    if (!isListening) {
      alert('🎤 Voice input activated! (This would use Web Speech API in production)');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="max-w-4xl mx-auto px-6 py-6 flex items-center gap-4">
          <a
            href="/patient"
            className="p-3 bg-gray-100 rounded-xl hover:bg-gray-200 transition"
          >
            <ArrowLeft className="w-8 h-8 text-gray-700" />
          </a>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900">Talk to Robot 🤖</h1>
            <p className="text-xl text-gray-600">I'm here to listen and help</p>
          </div>
          <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto max-w-4xl mx-auto w-full px-6 py-8">
        <div className="space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[75%] rounded-3xl px-8 py-6 ${
                  message.sender === 'user'
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                    : 'bg-white text-gray-900 shadow-md'
                }`}
              >
                <p className="text-2xl leading-relaxed">{message.content}</p>
                <p className={`text-base mt-3 ${
                  message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                }`}>
                  {message.timestamp.toLocaleTimeString('en-US', { 
                    hour: 'numeric', 
                    minute: '2-digit' 
                  })}
                </p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-white border-t-4 border-gray-200">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <div className="flex gap-4">
            <button
              onClick={handleVoiceInput}
              className={`p-6 rounded-2xl transition transform hover:scale-105 ${
                isListening 
                  ? 'bg-red-500 text-white animate-pulse' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {isListening ? <MicOff className="w-10 h-10" /> : <Mic className="w-10 h-10" />}
            </button>
            
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type your message..."
              className="flex-1 px-8 py-6 text-2xl border-4 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-400"
            />
            
            <button
              onClick={handleSend}
              disabled={!inputText.trim()}
              className="px-8 py-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl hover:from-blue-600 hover:to-purple-700 transition transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
            >
              <Send className="w-10 h-10" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
