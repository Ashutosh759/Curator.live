import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const SettingsPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [theme, setTheme] = useState('light');
  const [fontSize, setFontSize] = useState(16);
  const [audioGuide, setAudioGuide] = useState(true);
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl p-8 md:p-12 relative">
        <button onClick={() => navigate('/map')} className="absolute top-8 left-8 p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
        </button>

        <h1 className="text-3xl font-bold text-[#1a1a1a] mb-10 mt-4">Settings</h1>

        <div className="space-y-10">
            {/* Theme */}
            <div>
                <h3 className="text-lg font-bold text-[#1a1a1a] mb-4">Theme</h3>
                <div className="flex rounded-lg border border-gray-200 p-1 w-full max-w-md">
                    <button 
                        onClick={() => setTheme('light')}
                        className={`flex-1 py-2 rounded-md font-bold transition-all ${theme === 'light' ? 'bg-[#caac42] text-black shadow-sm' : 'text-gray-500 hover:bg-gray-50'}`}
                    >
                        Light
                    </button>
                    <button 
                        onClick={() => setTheme('dark')}
                        className={`flex-1 py-2 rounded-md font-bold transition-all ${theme === 'dark' ? 'bg-[#caac42] text-black shadow-sm' : 'text-gray-500 hover:bg-gray-50'}`}
                    >
                        Dark
                    </button>
                </div>
            </div>

            {/* Font Size */}
            <div>
                <div className="flex justify-between mb-4">
                    <h3 className="text-lg font-bold text-[#1a1a1a]">Font Size</h3>
                    <span className="text-gray-500 font-mono">{fontSize}px</span>
                </div>
                <input 
                    type="range" 
                    min="12" 
                    max="24" 
                    value={fontSize} 
                    onChange={(e) => setFontSize(e.target.value)}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#caac42]"
                />
            </div>

            {/* Audio Guide */}
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-bold text-[#1a1a1a]">Audio Guide</h3>
                    <p className="text-gray-500 text-sm">Play audio descriptions automatically</p>
                </div>
                <button 
                    onClick={() => setAudioGuide(!audioGuide)}
                    className={`w-14 h-8 rounded-full relative transition-colors ${audioGuide ? 'bg-[#caac42]' : 'bg-gray-300'}`}
                >
                    <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-transform shadow-sm ${audioGuide ? 'left-7' : 'left-1'}`}></div>
                </button>
            </div>

            {/* Notifications */}
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-bold text-[#1a1a1a]">Notifications</h3>
                    <p className="text-gray-500 text-sm">Receive museum announcements</p>
                </div>
                <button 
                    onClick={() => setNotifications(!notifications)}
                    className={`w-14 h-8 rounded-full relative transition-colors ${notifications ? 'bg-[#caac42]' : 'bg-gray-300'}`}
                >
                    <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-transform shadow-sm ${notifications ? 'left-7' : 'left-1'}`}></div>
                </button>
            </div>

            {/* Docent Actions */}
            {user && (
                <div className="pt-8 border-t border-gray-200">
                    <h3 className="text-lg font-bold text-[#1a1a1a] mb-4">Account</h3>
                    <button 
                        onClick={() => { logout(); navigate('/'); }}
                        className="w-full py-4 bg-black text-white rounded-xl font-bold hover:bg-gray-800 transition-colors"
                    >
                        Log Out ({user.username})
                    </button>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
