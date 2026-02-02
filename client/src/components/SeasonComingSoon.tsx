import React from "react";
import { FaCalendarAlt, FaFutbol } from "react-icons/fa";
import { Season } from "../context/SeasonContext";

type Props = {
  season: Season;
  title?: string;
};

const SeasonComingSoon: React.FC<Props> = ({ season, title = "Content" }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="relative mb-6">
        <div className="w-24 h-24 bg-gradient-to-br from-pink-100 to-pink-200 rounded-full flex items-center justify-center">
          <FaFutbol className="w-12 h-12 text-pink-500 animate-pulse" />
        </div>
        <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full flex items-center justify-center shadow-lg">
          <FaCalendarAlt className="w-5 h-5 text-white" />
        </div>
      </div>
      
      <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3 text-center">
        Season {season} Coming Soon
      </h3>
      
      <p className="text-gray-500 text-center max-w-md mb-6">
        {title} for Season {season} is not available yet. Stay tuned for exciting updates!
      </p>
      
      <div className="flex items-center gap-2 px-4 py-2 bg-pink-50 rounded-full">
        <span className="w-2 h-2 bg-pink-500 rounded-full animate-pulse"></span>
        <span className="text-sm font-medium text-pink-700">Coming Soon</span>
      </div>
    </div>
  );
};

export default SeasonComingSoon;
