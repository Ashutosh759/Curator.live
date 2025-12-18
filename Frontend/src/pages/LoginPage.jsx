import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(formData.username, formData.password);
      navigate('/map'); // Or similar "Dashboard" route
    } catch (err) {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] p-6 relative">
      {/* Background glow effect */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-radial from-[#1a1a1a] to-[#0a0a0a] opacity-50 pointer-events-none"></div>

      <div className="relative z-10 bg-[#111111] p-10 rounded-2xl shadow-2xl w-full max-w-md border border-[#222]">
        <div className="text-center mb-8">
           <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
           <p className="text-gray-400 text-sm">Sign in to your docent account to help visitors.</p>
        </div>
        
        {error && <div className="bg-red-900/50 border border-red-800 text-red-200 p-3 rounded mb-6 text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-300 mb-2">Username</label>
            <input 
              type="text" 
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#333] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#eab308] focus:ring-1 focus:ring-[#eab308] transition-colors"
              placeholder="Enter your username"
              value={formData.username}
              onChange={(e) => setFormData({...formData, username: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-300 mb-2">Password</label>
            <input 
              type="password" 
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#333] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#eab308] focus:ring-1 focus:ring-[#eab308] transition-colors"
              placeholder="Enter your password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>
          
          <button type="submit" className="w-full py-3 bg-[#eab308] text-black rounded-lg font-bold text-lg hover:bg-[#ca8a04] transition-colors shadow-lg shadow-[#eab308]/20">
            Sign In
          </button>
        </form>
        
        <p className="mt-8 text-center text-sm text-gray-500">
           Don't have an account? <button onClick={() => navigate('/register')} className="text-[#eab308] hover:text-[#ca8a04] font-bold ml-1 transition-colors">Sign up</button>
        </p>

        <div className="mt-6 pt-6 border-t border-[#222] text-center">
             <button onClick={() => navigate('/map')} className="text-gray-600 hover:text-gray-400 text-xs">← Back to Museum</button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
