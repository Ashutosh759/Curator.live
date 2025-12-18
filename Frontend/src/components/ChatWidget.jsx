import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useSocket } from '../context/SocketContext';
import { useAuth } from '../context/AuthContext';

const ChatWidget = ({ exhibitId, isFullPage = false }) => {
  const socket = useSocket();
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!socket || !exhibitId) return;

    // Join room
    socket.emit('joinRoom', { exhibitId });

    // Listen for messages
    const handleMessage = (msg) => {
      setMessages((prev) => [...prev, msg]);
    };

    // Load initial history
    const fetchHistory = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/chats/${exhibitId}`);
            if (res.data && res.data.messages) {
                setMessages(res.data.messages);
            }
        } catch (err) {
            console.error("Failed to load chat history", err);
        }
    };
    fetchHistory();
    
    socket.on('message', handleMessage);

    return () => {
        socket.off('message', handleMessage);
      // socket.emit('leaveRoom', { exhibitId }); // If backend supports it
    };
  }, [socket, exhibitId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    if (user && user.role === 'docent') {
       socket.emit('docentReply', { exhibitId, text: input, token: user.token });
    } else {
       // Visitor
       socket.emit('sendMessage', { exhibitId, text: input, visitorName: 'Visitor' });
    }
    setInput('');
  };

  return (
    <div className={`flex flex-col h-full ${!isFullPage ? 'bg-white rounded-2xl shadow-xl border border-slate-200 h-[500px]' : 'bg-transparent'}`}>
      {!isFullPage && (
        <div className="bg-slate-900 text-white p-4 font-bold flex justify-between items-center">
            <span>Live Q&A</span>
            <span className="text-xs bg-emerald-500 px-2 py-1 rounded text-black">
            {user?.role === 'docent' ? 'Docent Mode' : 'Ask a Docent'}
            </span>
        </div>
      )}

      <div className={`flex-1 overflow-y-auto p-6 space-y-4 ${isFullPage ? 'bg-[#111]' : 'bg-slate-50'}`}>
        {!isFullPage && messages.length === 0 && (
            <div className="text-center text-gray-500 text-sm mt-10">
                Ask a question to start chatting!
            </div>
        )}
        
        {isFullPage && messages.length === 0 && (
             <div className="flex items-center justify-center h-full text-gray-600 italic">
                 Welcome! Type a message below to start chatting with a docent.
             </div>
        )}

        {messages.map((msg, idx) => {
           const isDocent = msg.sender === 'docent';
           
           return (
             <div key={idx} className={`flex ${isDocent ? 'justify-start' : 'justify-end'}`}>
               <div className={`max-w-[80%] rounded-2xl px-5 py-3 text-sm shadow-md
                  ${isDocent 
                    ? 'bg-[#1f1f1f] text-gray-200 rounded-tl-none border border-[#333]' 
                    : 'bg-[#caac42] text-black rounded-tr-none font-medium'}`}>
                 <div className="font-bold text-[10px] opacity-70 mb-1 uppercase tracking-wider">
                   {isDocent ? 'Docent' : 'You'}
                 </div>
                 {msg.text}
               </div>
             </div>
           );
        })}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSend} className={`p-4 ${isFullPage ? 'bg-[#161616] border-t border-[#333]' : 'bg-white border-t border-slate-200'} flex gap-3`}>
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={user?.role === 'docent' ? "Reply to visitor..." : "Type your message..."}
          className={`flex-1 px-5 py-3 rounded-xl focus:outline-none transition-all ${
              isFullPage 
              ? 'bg-[#222] border border-[#333] text-white placeholder-gray-600 focus:border-[#caac42]' 
              : 'border border-slate-300 focus:ring-1 focus:ring-blue-500'
          }`}
        />
        <button type="submit" className={`p-3 rounded-xl transition-colors ${isFullPage ? 'bg-[#caac42] text-black hover:bg-[#b09639] font-bold px-6' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
          {isFullPage ? 'Send' : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
          )}
        </button>
      </form>
    </div>
  );
};

export default ChatWidget;
