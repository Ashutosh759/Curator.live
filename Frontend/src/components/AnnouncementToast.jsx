import React, { useEffect, useState } from 'react';
import { useSocket } from '../context/SocketContext';

const AnnouncementToast = () => {
  const socket = useSocket();
  const [announcement, setAnnouncement] = useState(null);

  useEffect(() => {
    if (!socket) return;

    socket.on('announcement', (message) => {
      setAnnouncement(message);
      setTimeout(() => setAnnouncement(null), 5000); // Hide after 5s
    });

    return () => socket.off('announcement');
  }, [socket]);

  if (!announcement) return null;

  return (
    <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-black px-6 py-3 rounded-lg shadow-lg z-50 animate-bounce">
      <span className="font-bold">📢 Announcement:</span> {announcement}
    </div>
  );
};

export default AnnouncementToast;
