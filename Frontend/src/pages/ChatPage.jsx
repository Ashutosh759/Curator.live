import React, { useState } from 'react';
import ChatWidget from '../components/ChatWidget';
import { useAuth } from '../context/AuthContext';

const ChatPage = () => {
    const { user } = useAuth();
    const [selectedChat, setSelectedChat] = useState('global');

    return (
        <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-6 md:p-12">
            <div className="w-full max-w-6xl h-[80vh] bg-[#111] rounded-3xl overflow-hidden shadow-2xl border border-[#333] flex">
                {/* Sidebar */}
                <div className="w-80 bg-[#161616] border-r border-[#333] flex flex-col hidden md:flex">
                    <div className="p-6 border-b border-[#333]">
                        <h2 className="text-xl font-bold text-white">Live Chat</h2>
                        <span className="text-xs text-green-500 flex items-center gap-1 mt-1">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                            Online
                        </span>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto p-4 space-y-2">
                        <div className="p-3 bg-[#1f1f1f] rounded-xl border border-[#333] cursor-pointer">
                            <div className="text-white font-bold text-sm">Ashutosh Jha</div>
                            <div className="text-gray-500 text-xs truncate">Last message...</div>
                        </div>
                        {/* Placeholder for more chats */}
                    </div>
                    
                    <div className="p-4 border-t border-[#333] text-center text-xs text-gray-500">
                        {user ? `Logged in as ${user.username}` : 'Visitor Mode'}
                    </div>
                </div>

                {/* Main Chat Area - We're wrapping ChatWidget here specifically or we could expand it */}
                <div className="flex-1 flex flex-col relative bg-[#111]">
                    {/* Header Overlay (Visually matching design) */}
                    <div className="absolute top-0 left-0 w-full p-6 bg-[#111]/90 backdrop-blur-sm border-b border-[#333] z-10 flex justify-between items-center">
                         <div>
                            <h2 className="text-white font-bold text-lg">Live Chat with Docent</h2>
                            <p className="text-gray-500 text-xs">ID: {selectedChat === 'global' ? (user ? `docent_${user.username}` : 'visitor_176602...') : selectedChat}</p>
                         </div>
                         <div className="flex items-center gap-2">
                             <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                             <span className="text-gray-300 text-xs">Connected</span>
                         </div>
                    </div>

                    {/* Embedding the ChatWidget logic but hiding its internal header to match our layout */}
                    <div className="flex-1 pt-20 h-full">
                        <ChatWidget exhibitId="global_help_desk" isFullPage={true} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChatPage;
