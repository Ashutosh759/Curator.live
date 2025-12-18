import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SidebarMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const toggleMenu = () => setIsOpen(!isOpen);

  const menuItems = [
    { name: 'Home', path: '/map' },
    { name: 'Museum Map', path: '/map', hash: '#map-section' },
    { name: 'Feed', path: '/feed' },
    { name: 'Live Chat', path: '/chat' },
    { name: 'Settings', path: '/settings' },
  ];

  const handleNavigation = (item) => {
    if (item.path === '/map' && item.hash) {
      if (location.pathname !== '/map') {
        navigate('/map');
        setTimeout(() => {
            document.getElementById('map-section')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        document.getElementById('map-section')?.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(item.path);
    }
    setIsOpen(false);
  };

  if (location.pathname === '/') return null;

  return (
    <>
      {/* Trigger Button */}
      <button 
        onClick={toggleMenu}
        className="fixed top-8 left-8 z-50 p-3 rounded-full border-2 border-white/30 bg-black/40 backdrop-blur-md text-white hover:bg-black/60 hover:border-white transition-all shadow-xl transform hover:scale-110"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div 
            className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm transition-opacity"
            onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <div className={`fixed top-0 left-0 h-full w-80 bg-[#161616] z-50 transform transition-transform duration-300 ease-in-out shadow-2xl border-r border-[#333] ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-8 flex flex-col h-full">
            <h2 className="text-[#eab308] text-2xl font-bold mb-10 tracking-wide">CuratorLive</h2>
            
            <nav className="flex-1 space-y-6">
                {menuItems.map((item) => (
                    <button 
                        key={item.name}
                        onClick={() => handleNavigation(item)}
                        className={`w-full text-left text-lg font-medium transition-colors ${
                            location.pathname === item.path && !item.hash 
                                ? 'text-white' 
                                : 'text-gray-400 hover:text-white'
                        }`}
                    >
                        {item.name}
                    </button>
                ))}
            </nav>

            <div className="pt-8 border-t border-[#333] space-y-4">
                {user ? (
                     <div className="space-y-4">
                        <div className="text-gray-400 text-sm mb-2">Logged in as <span className="text-white">{user.username || 'Docent'}</span></div>
                        <button 
                            onClick={() => { logout(); setIsOpen(false); }}
                            className="w-full py-3 border border-[#eab308] text-[#eab308] rounded-xl font-bold hover:bg-[#eab308] hover:text-black transition-all"
                        >
                            Log Out
                        </button>
                    </div>
                ) : (
                    <>
                        <button 
                            onClick={() => { navigate('/login'); setIsOpen(false); }}
                            className="w-full py-3 border border-[#eab308] text-[#eab308] rounded-xl font-bold hover:bg-[#eab308]/10 transition-all"
                        >
                            Docent Login
                        </button>
                        <button 
                            onClick={() => { navigate('/register'); setIsOpen(false); }}
                            className="w-full py-3 bg-[#eab308] text-black rounded-xl font-bold hover:bg-[#ca8a04] transition-all shadow-lg shadow-[#eab308]/20"
                        >
                            Docent Sign Up
                        </button>
                    </>
                )}
            </div>
        </div>
      </div>
    </>
  );
};

export default SidebarMenu;
