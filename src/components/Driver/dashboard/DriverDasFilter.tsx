import React, { useState, useRef, useEffect } from "react";
import { ChevronDown,  } from "lucide-react";
import img from "@/assets/pp.png"
const DriverDasFilter: React.FC = () => {
  const [distance, setDistance] = useState("25 miles");
  const [distanceOpen, setDistanceOpen] = useState(false);

  const [sort, setSort] = useState("Priority");
  const [sortOpen, setSortOpen] = useState(false);

  const distanceRef = useRef<HTMLDivElement>(null);
  const sortRef = useRef<HTMLDivElement>(null);

  const distanceOptions = ["10 miles", "25 miles", "50 miles", "100 miles"];
  const sortOptions = ["Priority", "Latest", "Closest"];

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (distanceRef.current && !distanceRef.current.contains(event.target as Node)) {
        setDistanceOpen(false);
      }
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setSortOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="w-full p-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="hidden sm:block"></div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">

          {/* Distance Dropdown */}
          <div ref={distanceRef} className="relative w-full sm:w-48">
            <button
              onClick={() => {
                setDistanceOpen(!distanceOpen);
                setSortOpen(false);
              }}
              className="w-full cursor-pointer flex items-center justify-between  px-4 py-2.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <div className="flex items-center gap-2">
                {/* <Target className="w-4 h-4 text-blue-600" /> */}
                <span className="text-sm font-medium text-gray-700">{distance}</span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
                  distanceOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {distanceOpen && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-xl z-50 py-1 animate-in fade-in slide-in-from-top-2 duration-200">
                {distanceOptions.map((item, index) => (
                  <button
                    key={item}
                    onClick={() => {
                      setDistance(item);
                      setDistanceOpen(false);
                    }}
                    className={`w-full px-4 py-2.5 text-left text-sm hover:bg-blue-50 transition-colors duration-150 cursor-pointer ${
                      distance === item ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-700"
                    } ${index === 0 ? "rounded-t-lg" : ""} ${
                      index === distanceOptions.length - 1 ? "rounded-b-lg" : ""
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sort Dropdown */}
          <div ref={sortRef} className="relative w-full sm:w-48">
            <button
              onClick={() => {
                setSortOpen(!sortOpen);
                setDistanceOpen(false);
              }}
              className="w-full cursor-pointer flex items-center justify-between  px-4 py-2.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <div className="flex items-center gap-2">
                {/* <svg className="w-4 h-4 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 6h18M7 12h10M11 18h2" />
                </svg> */}
                <img src={img} alt="" />
                <span className="text-sm font-medium text-gray-700">{sort}</span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
                  sortOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {sortOpen && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-xl z-50 py-1 animate-in fade-in slide-in-from-top-2 duration-200">
                {sortOptions.map((item, index) => (
                  <button
                    key={item}
                    onClick={() => {
                      setSort(item);
                      setSortOpen(false);
                    }}
                    className={`w-full px-4 py-2.5 text-left text-sm hover:bg-blue-50 transition-colors duration-150 cursor-pointer ${
                      sort === item ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-700"
                    } ${index === 0 ? "rounded-t-lg" : ""} ${
                      index === sortOptions.length - 1 ? "rounded-b-lg" : ""
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default DriverDasFilter;