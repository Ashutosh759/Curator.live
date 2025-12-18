import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import ChatWidget from '../components/ChatWidget';
import { useLocationContext } from '../context/LocationContext';

// Assets
import imgCalder from '../assets/Alexander_Calder.png';
import imgPortraits from '../assets/American_Potraits.jpeg';
import imgArtifacts from '../assets/Ancient_Artifacts.jpeg';
import imgFossil from '../assets/Fossil_collection.jpeg';
import imgGothic from '../assets/Italian_Gothic.png';
import imgSculpture from '../assets/Sculpture_Garden.png';

const imageMap = {
    'American Portraits': imgPortraits,
    'Sculpture Garden': imgSculpture,
    'Italian Gothic Art': imgGothic,
    'Ancient Artifacts': imgArtifacts,
    'Fossil Collection': imgFossil,
    'Alexander Calder Tower': imgCalder
};

const ExhibitPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { enterExhibit } = useLocationContext();
  const [exhibit, setExhibit] = useState(null);

  useEffect(() => {
    enterExhibit(id); // Sync context

    const fetchExhibit = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/exhibits/${id}`);
        setExhibit(res.data);
      } catch (err) {
        console.error("Error fetching exhibit");
      }
    };
    fetchExhibit();
  }, [id, enterExhibit]);

  if (!exhibit) return <div className="p-10 text-center">Loading Exhibit...</div>;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Content Area */}
      <div className="flex-1 p-6 md:p-10 overflow-y-auto">
        <button onClick={() => navigate('/map')} className="mb-6 text-slate-500 hover:text-slate-800 flex items-center gap-2">
           ← Back to Map
        </button>
        
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            {/* Image Mapping Logic for Demo */}
            {(exhibit.imageUrl || imageMap[exhibit.name]) && (
              <div className="h-64 md:h-96 w-full bg-slate-200">
                <img src={imageMap[exhibit.name] || exhibit.imageUrl} alt={exhibit.name} className="w-full h-full object-cover" />
              </div>
            )}
           
           <div className="p-8">
             <div className="flex justify-between items-start mb-6">
               <div>
                  <h1 className="text-4xl font-bold text-slate-900 mb-2">{exhibit.name}</h1>
                  <span className="inline-block bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-sm font-medium">
                    {exhibit.location}
                  </span>
               </div>
             </div>

             <p className="text-lg text-slate-700 leading-relaxed mb-8">
               {exhibit.description}
             </p>

             {exhibit.history && (
               <div className="mb-8 p-6 bg-amber-50 rounded-xl border border-amber-100">
                 <h3 className="font-serif text-xl text-amber-900 mb-3">Historical Context</h3>
                 <p className="text-amber-800">{exhibit.history}</p>
               </div>
             )}

             {exhibit.facts && (
               <div>
                 <h3 className="font-bold text-slate-900 mb-3">Did You Know?</h3>
                 <ul className="list-disc pl-5 space-y-2 text-slate-600">
                    {exhibit.facts.map((fact, i) => (
                      <li key={i}>{fact}</li>
                    ))}
                 </ul>
               </div>
             )}
           </div>
        </div>
      </div>

      {/* Sidebar Chat */}
      <div className="w-full md:w-[400px] p-6 bg-slate-100 border-l border-slate-200">
        <ChatWidget exhibitId={id} />
      </div>
    </div>
  );
};

export default ExhibitPage;
