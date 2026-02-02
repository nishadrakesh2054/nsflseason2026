import React, { createContext, useContext, useState } from 'react';

export type Season = '2025' | '2026';

type SeasonContextType = {
  season: Season;
  changeSeason: (s: Season) => void;
};

const SeasonContext = createContext<SeasonContextType | null>(null);

export const SeasonProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [season, setSeason] = useState<Season>(
    (localStorage.getItem('season') as Season) ?? '2025'
  );

  const changeSeason = (s: Season) => {
    localStorage.setItem('season', s);
    setSeason(s);
  };

  return (
    <SeasonContext.Provider value={{ season, changeSeason }}>
      {children}
    </SeasonContext.Provider>
  );
};

export const useSeason = () => {
  const ctx = useContext(SeasonContext);
  if (!ctx) throw new Error('useSeason must be used inside SeasonProvider');
  return ctx;
};
