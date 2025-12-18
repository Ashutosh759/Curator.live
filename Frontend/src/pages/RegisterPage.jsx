import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
        setError("Passwords do not match");
        return;
    }
    
    try {
      await register(formData.username, formData.password);
      navigate('/map');
    } catch (err) {
      setError(err.response?.data?.msg || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] p-6 relative">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-radial from-[#1a1a1a] to-[#0a0a0a] opacity-50 pointer-events-none"></div>

      <div className="relative z-10 bg-[#111111] p-10 rounded-2xl shadow-2xl w-full max-w-md border border-[#222]">
        <div className="text-center mb-8">
           <h2 className="text-3xl font-bold text-white mb-2">Create Account</h2>
           <p className="text-gray-400 text-sm">Join the museum as a verified docent.</p>
        </div>
        
        {error && <div className="bg-red-900/50 border border-red-800 text-red-200 p-3 rounded mb-6 text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-300 mb-2">Username</label>
            <input 
              type="text" 
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#333] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#eab308] focus:ring-1 focus:ring-[#eab308] transition-colors"
              placeholder="Choose a username"
              value={formData.username}
              onChange={(e) => setFormData({...formData, username: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-300 mb-2">Password</label>
            <input 
              type="password" 
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#333] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#eab308] focus:ring-1 focus:ring-[#eab308] transition-colors"
              placeholder="Create a password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-300 mb-2">Confirm Password</label>
            <input 
              type="password" 
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#333] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#eab308] focus:ring-1 focus:ring-[#eab308] transition-colors"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
            />
          </div>
          
          <button type="submit" className="w-full py-3 bg-[#eab308] text-black rounded-lg font-bold text-lg hover:bg-[#ca8a04] transition-colors shadow-lg shadow-[#eab308]/20">
            Sign Up
          </button>
        </form>
        
        <p className="mt-8 text-center text-sm text-gray-500">
           Already have an account? <button onClick={() => navigate('/login')} className="text-[#eab308] hover:text-[#ca8a04] font-bold ml-1 transition-colors">Sign in</button>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
