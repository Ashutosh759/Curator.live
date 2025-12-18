import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

// Assets
import imgCalder from '../assets/Alexander_Calder.png';
import imgPortraits from '../assets/American_Potraits.jpeg';
import imgArtifacts from '../assets/Ancient_Artifacts.jpeg';
import imgFossil from '../assets/Fossil_collection.jpeg';
import imgGothic from '../assets/Italian_Gothic.png';
import imgSculpture from '../assets/Sculpture_Garden.png';

const FeedPage = () => {
    const navigate = useNavigate();
    const [highlights, setHighlights] = useState([]);
    const [loading, setLoading] = useState(true);

    // Image Mapping
    const imageMap = {
        'American Portraits': imgPortraits,
        'Sculpture Garden': imgSculpture,
        'Italian Gothic Art': imgGothic,
        'Ancient Artifacts': imgArtifacts,
        'Fossil Collection': imgFossil,
        'Alexander Calder Tower': imgCalder
    };

    useEffect(() => {
        const fetchExhibits = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/exhibits`);
                const mappedData = res.data.map(item => ({
                    ...item,
                    image: imageMap[item.name] || item.imageUrl || imgArtifacts,
                    // Ensure we use the real _id 
                    id: item._id
                }));
                setHighlights(mappedData);
                setLoading(false);
            } catch (err) {
                console.error("Failed to fetch feed", err);
                setLoading(false);
            }
        };
        fetchExhibits();
    }, []);

    if (loading) return <div className="min-h-screen flex items-center justify-center bg-[#f8f9fa] text-slate-500">Loading Highlights...</div>;

    return (
        <div className="min-h-screen bg-[#f8f9fa] text-slate-900 p-6 md:p-12">
            <div className="max-w-7xl mx-auto">
                <div className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 text-[#1a1a1a]">All Museum Highlights</h1>
                    <p className="text-gray-500 text-lg">Scroll through every featured exhibit currently available in CuratorLive.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {highlights.map((item) => (
                        <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col h-full" onClick={() => navigate(`/exhibit/${item.id}`)}>
                            <div className="h-64 overflow-hidden relative">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            </div>
                            <div className="p-8 flex-1 flex flex-col">
                                <h3 className="text-2xl font-bold mb-3 group-hover:text-[#eab308] transition-colors">{item.name}</h3>
                                <p className="text-gray-500 leading-relaxed mb-6 flex-1 line-clamp-3">{item.description}</p>
                                
                                <div className="flex gap-3 mt-auto">
                                    <span className="px-4 py-1.5 bg-[#f3f4f6] rounded-full text-sm font-bold text-[#4b5563]">{item.location}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FeedPage;
