import React, { createContext, useContext, useState } from 'react';

const LocationContext = createContext();

export const useLocationContext = () => useContext(LocationContext);

export const LocationProvider = ({ children }) => {
  const [currentExhibit, setCurrentExhibit] = useState(null); // Exhibit ID

  const enterExhibit = (exhibitId) => {
    setCurrentExhibit(exhibitId);
  };

  return (
    <LocationContext.Provider value={{ currentExhibit, enterExhibit }}>
      {children}
    </LocationContext.Provider>
  );
};
