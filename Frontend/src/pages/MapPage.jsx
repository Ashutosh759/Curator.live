import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useLocationContext } from '../context/LocationContext';

// Assets
import heroBg from '../assets/British_Museum.jpg';
import mapImg from '../assets/Museum_Map.jpg';
import imgCalder from '../assets/Alexander_Calder.png';
import imgPortraits from '../assets/American_Potraits.jpeg';
import imgArtifacts from '../assets/Ancient_Artifacts.jpeg';
import imgFossil from '../assets/Fossil_collection.jpeg';
import imgGothic from '../assets/Italian_Gothic.png';
import imgSculpture from '../assets/Sculpture_Garden.png';

const MapPage = () => {
  const navigate = useNavigate();
  const { enterExhibit } = useLocationContext();

  // Image Mapping
  const imageMap = {
    'American Portraits': imgPortraits,
    'Sculpture Garden': imgSculpture,
    'Italian Gothic Art': imgGothic,
    'Ancient Artifacts': imgArtifacts,
    'Fossil Collection': imgFossil,
    'Alexander Calder Tower': imgCalder
  };

  const [exhibits, setExhibits] = useState([]);

  useEffect(() => {
    // Fetch exhibits to populate map
    const fetchExhibits = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/exhibits`);
        // Map backend data to local images
        const mappedExhibits = res.data.map(item => ({
            ...item,
            image: imageMap[item.name] || item.imageUrl || imgArtifacts, // Fallback
            id: item._id // Ensure ID is mapped for navigation
        }));
        setExhibits(mappedExhibits);
      } catch (err) {
        console.error("Failed to fetch exhibits", err);
        // Fallback static data if fetch fails (prevents empty screen during dev)
        setExhibits([
            { id: '1', name: 'American Portraits', image: imgPortraits, range: '1700-2000', tag: 'Art' },
            { id: '2', name: 'Sculpture Garden', image: imgSculpture, range: 'Various', tag: 'Art' },
            { id: '3', name: 'Italian Gothic Art', image: imgGothic, range: '1200-1500', tag: 'Art' },
            { id: '4', name: 'Ancient Artifacts', image: imgArtifacts, range: '3000 BCE - 500 CE', tag: 'History' },
            { id: '5', name: 'Fossil Collection', image: imgFossil, range: 'Prehistoric', tag: 'Science' },
            { id: '6', name: 'Alexander Calder Tower', image: imgCalder, range: 'Modern', tag: 'Sculpture' },
        ]);
      }
    };

    fetchExhibits();
  }, []);

  // Map Zones configuration (simulated positions on the map image)
  const mapZones = [
    { id: 'zoneA', name: 'Ancient Artifacts', top: '40%', left: '30%' },
    { id: 'zoneB', name: 'American Portraits', top: '40%', left: '70%' },
    { id: 'zoneC', name: 'Sculpture Garden', top: '70%', left: '35%' },
    { id: 'zoneD', name: 'Italian Gothic Art', top: '70%', left: '65%' },
  ];
  
  const handleZoneClick = (zoneName) => {
      const targetExhibit = exhibits.find(e => e.name === zoneName);
      if (targetExhibit) {
          enterExhibit(targetExhibit.id);
          navigate(`/exhibit/${targetExhibit.id}`);
      }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans">
      {/* Hero Section */}
      <div 
        className="relative h-screen w-full bg-cover bg-center flex items-center justify-center text-center px-4"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#0a0a0a]"></div>
        <div className="relative z-10 max-w-5xl opacity-100 animate-fade-in-up">
          <h1 className="text-6xl md:text-8xl font-serif font-bold mb-8 tracking-wide leading-tight text-white drop-shadow-2xl">
            Explore the Museum <br/> Like Never Before
          </h1>
          <p className="text-2xl md:text-3xl text-gray-200 mb-12 max-w-3xl mx-auto font-light tracking-wider drop-shadow-md">
            Interactive, location-aware digital guide with real-time docent conversations.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => document.getElementById('exhibits-section').scrollIntoView({ behavior: 'smooth' })}
              className="px-10 py-5 bg-[#eab308] text-black font-bold rounded-full hover:bg-[#ca8a04] transition-all transform hover:scale-105 shadow-lg text-xl"
            >
              Start Exploring
            </button>
            <button 
               onClick={() => document.getElementById('map-section').scrollIntoView({ behavior: 'smooth' })}
               className="px-10 py-5 bg-white/10 backdrop-blur-md border border-white/30 text-white font-bold rounded-full hover:bg-white/20 transition-all text-xl"
            >
              Open Museum Map
            </button>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
           </svg>
        </div>
      </div>

      {/* Info Cards Section */}
      <div className="py-20 px-6 md:px-20 bg-[#111111]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
           {[
             { title: 'Plan your visit', desc: 'Book tickets and plan your day including exhibitions, facilities, and travel.' },
             { title: 'Museum map', desc: 'Navigate with ease using our smart floor-by-floor plan and discover what not to miss.' },
             { title: 'Galleries', desc: 'Walk through two million years of history and culture across more than 50 galleries.' },
             { title: 'Family visits', desc: 'From family facilities to activities and events, discover how to make the most of your day.' }
           ].map((item, i) => (
             <div key={i} className="bg-[#1a1a1a] p-8 rounded-xl hover:bg-[#252525] transition-colors cursor-pointer group">
               <h3 className="text-2xl font-bold mb-4 group-hover:text-[#eab308] transition-colors">{item.title}</h3>
               <p className="text-gray-400 leading-relaxed">{item.desc}</p>
             </div>
           ))}
        </div>
      </div>

      {/* Featured Exhibits */}
      <div id="exhibits-section" className="py-20 px-6 bg-[#0a0a0a]">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Featured Exhibits</h2>
          <p className="text-gray-400">Handpicked highlights from the live feed—tap to dive deeper.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {exhibits.slice(0, 4).map((exhibit) => (
            <div 
              key={exhibit.id}
              onClick={() => navigate(`/exhibit/${exhibit.id}`)} // In simpler app we navigate, real app uses IDs
              className="bg-white text-black rounded-lg overflow-hidden cursor-pointer hover:shadow-2xl transition-all group"
            >
              <div className="h-64 overflow-hidden">
                <img src={exhibit.image} alt={exhibit.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{exhibit.name}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">Discover the rich history of {exhibit.name}...</p>
                <div className="flex gap-2">
                   {exhibit.range && <span className="px-3 py-1 bg-gray-200 rounded-full text-xs font-bold text-gray-700">{exhibit.range}</span>}
                   {exhibit.tag && <span className="px-3 py-1 bg-gray-200 rounded-full text-xs font-bold text-gray-700">{exhibit.tag}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Museum Map Section */}
      <div id="map-section" className="py-20 px-6 bg-[#111111]">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold mb-2">Museum Map</h2>
          <p className="text-gray-400">Glance at the floor plan and hop into any zone instantly.</p>
        </div>

        <div className="max-w-6xl mx-auto relative group">
           <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#333]">
             <img src={mapImg} alt="Museum Map" className="w-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
             
             {/* Map Markers */}
             {mapZones.map((zone) => (
               <div 
                 key={zone.id}
                 className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group/marker"
                 style={{ top: zone.top, left: zone.left }}
                 onClick={() => handleZoneClick(zone.name)}
               >
                 <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-[#eab308] rounded-full animate-ping absolute"></div>
                    <div className="w-4 h-4 bg-[#eab308] rounded-full relative shadow-[0_0_15px_rgba(234,179,8,0.6)]"></div>
                    <span className="bg-black/80 text-white px-3 py-1 rounded-md text-sm font-medium whitespace-nowrap opacity-0 group-hover/marker:opacity-100 transition-opacity">
                      {zone.name} ({zone.id.replace('zone', 'Zone ')})
                    </span>
                 </div>
               </div>
             ))}

             {/* Zone Labels */}
             <div className="absolute top-4 left-4 bg-black/60 px-3 py-1 rounded text-xs font-bold">Zone A</div>
             <div className="absolute top-4 right-4 bg-black/60 px-3 py-1 rounded text-xs font-bold">Zone B</div>
             <div className="absolute bottom-4 left-4 bg-black/60 px-3 py-1 rounded text-xs font-bold">Zone C</div>
             <div className="absolute bottom-4 right-4 bg-black/60 px-3 py-1 rounded text-xs font-bold">Zone D</div>
           </div>
        </div>
      </div>

      {/* Explore For Yourself (Horizontal Scroll) */}
      <div className="py-20 px-6 bg-[#f5f5f5] text-black overflow-hidden">
        <div className="text-center mb-12">
           <h2 className="text-4xl font-bold mb-4 text-[#111]">Explore for yourself</h2>
        </div>
        
        {/* Horizontal Scroll Container */}
        <div className="max-w-7xl mx-auto relative group/scroll">
           <div className="flex gap-10 overflow-x-auto pb-10 px-4 snap-x snap-mandatory scrollbar-hide">
             {exhibits.map((exhibit) => (
               <div 
                 key={exhibit.id} 
                 className="flex-none w-64 flex flex-col items-center cursor-pointer group snap-center" 
                 onClick={() => navigate(`/exhibit/${exhibit.id}`)}
               >
                 <div className="w-48 h-48 rounded-full overflow-hidden shadow-xl mb-6 relative border-4 border-transparent group-hover:border-[#eab308] transition-all transform group-hover:scale-105 duration-300">
                   <img src={exhibit.image} alt={exhibit.name} className="w-full h-full object-cover" />
                   <div className="absolute bottom-4 right-4 bg-[#eab308] p-2 rounded-full text-black opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                       <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clipRule="evenodd" />
                     </svg>
                   </div>
                 </div>
                 <span className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-1">Explore</span>
                 <h3 className="text-lg font-bold text-center max-w-[200px] leading-tight">{exhibit.name}</h3>
               </div>
             ))}
           </div>
           
           {/* Fade edges */}
           <div className="absolute top-0 left-0 h-full w-20 bg-gradient-to-r from-[#f5f5f5] to-transparent pointer-events-none"></div>
           <div className="absolute top-0 right-0 h-full w-20 bg-gradient-to-l from-[#f5f5f5] to-transparent pointer-events-none"></div>
        </div>
        
        <div className="text-center mt-8">
          <button className="px-8 py-3 bg-[#111] text-white font-bold rounded hover:bg-[#333] transition-colors">
            More museum views
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black py-16 px-6 border-t border-[#222]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-sm text-gray-400">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">CuratorLive</h3>
            <p>Interactive, location-aware digital guide with real-time docent conversations.</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Explore</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-[#eab308]">Exhibits</a></li>
              <li><a href="#" className="hover:text-[#eab308]">Museum Map</a></li>
              <li><a href="#" className="hover:text-[#eab308]">Live Chat</a></li>
              <li><a href="#" className="hover:text-[#eab308]">Announcements</a></li>
            </ul>
          </div>
          <div>
             <h4 className="text-white font-bold mb-4">For Docents</h4>
             <ul className="space-y-2">
               <li><a href="/login" className="hover:text-[#eab308]">Dashboard</a></li>
               <li><a href="#" className="hover:text-[#eab308]">Live Chats</a></li>
               <li><a href="#" className="hover:text-[#eab308]">Availability</a></li>
             </ul>
          </div>
          <div>
             <h4 className="text-white font-bold mb-4">Visit</h4>
             <ul className="space-y-2">
               <li><a href="#" className="hover:text-[#eab308]">Plan your visit</a></li>
               <li><a href="#" className="hover:text-[#eab308]">Galleries</a></li>
               <li><a href="#" className="hover:text-[#eab308]">Family visits</a></li>
             </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 flex flex-col md:flex-row justify-between pt-8 border-t border-[#222] text-xs">
           <p>© 2025 CuratorLive</p>
           <p>Crafted for immersive museum journeys</p>
        </div>
      </footer>
    </div>
  );
};

export default MapPage;
