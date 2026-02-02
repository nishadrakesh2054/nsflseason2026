import React, { useState, useRef, useEffect } from "react";
import { FaChevronDown, FaCheck, FaCalendarAlt } from "react-icons/fa";
import { useSeason, type Season } from "../context/SeasonContext";

const SeasonDropdown: React.FC = () => {
  const { season, changeSeason } = useSeason();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const seasons: { value: Season; label: string }[] = [
    { value: "2025", label: "Season 2025" },
    { value: "2026", label: "Season 2026" },
  ];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (value: Season) => {
    changeSeason(value);
    setIsOpen(false);
  };

  const currentSeason = seasons.find((s) => s.value === season);

  return (
     <div className="relative inline-block" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-3 px-2 py-2 bg-gradient-to-r from-pink-600 to-pink-700 text-white rounded-xl shadow-lg hover:shadow-xl hover:from-pink-700 hover:to-pink-800 transition-all duration-300 font-medium text-sm border border-pink-500/30"
      >
        <FaCalendarAlt className="w-4 h-4 text-pink-200 group-hover:text-white transition-colors" />
        <div className="flex items-center gap-1">
          <span className="text-pink-100">Season</span>
          <span className="font-bold text-white">{season}</span>
        </div>
        <FaChevronDown
          className={`w-3 h-3 text-pink-200 transition-all duration-300 ${
            isOpen ? "rotate-180 text-white" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-38 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50 animate-fade-in">
          <div className="px-3 py-2 bg-gray-50 border-b border-gray-100">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Select Season</p>
          </div>
          {seasons.map((s) => (
            <button
              key={s.value}
              onClick={() => handleSelect(s.value)}
              className={`w-full text-left px-4 py-3 text-sm transition-all duration-200 flex items-center justify-between ${
                season === s.value
                  ? "bg-gradient-to-r from-pink-50 to-pink-100 text-pink-700 font-semibold"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <span>{s.label}</span>
              {season === s.value && (
                <FaCheck className="w-3 h-3 text-pink-600" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SeasonDropdown;
