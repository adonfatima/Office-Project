import React, { useEffect, useRef, useState } from "react";
import { ChevronDown, Plus, Search } from "lucide-react";
import img from "@/assets/calendar-full month (1).png";
import { Link } from "react-router-dom";

interface SelDasFilterProps {
  onSearch: (search: string) => void;
  onDateFilterChange: (filter: string) => void;
}

const SelDasFilter: React.FC<SelDasFilterProps> = ({
  onSearch,
  onDateFilterChange,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDateFilter, setSelectedDateFilter] = useState("LAST_WEEK");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const dateOptions = [
    { label: "Yesterday", value: "YESTERDAY" },
    { label: "This Week", value: "THIS_WEEK" },
    { label: "This Month", value: "THIS_MONTH" },
    { label: "Last Week", value: "LAST_WEEK" },
    { label: "Last Month", value: "LAST_MONTH" },
    { label: "All Time", value: "ALL" },
  ];

  const currentLabel =
    dateOptions.find((o) => o.value === selectedDateFilter)?.label ||
    "Last Week";

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleDateChange = (value: string) => {
    setSelectedDateFilter(value);
    setDropdownOpen(false);
    onDateFilterChange(value);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearch(value);
  };

  return (
    <>
      <div className="w-full">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex-1 max-w-3xl">
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Search Input */}
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by animal name, location..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                {/* Date Filter Dropdown */}
                <div ref={dropdownRef} className="relative">
                  <button
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    className="flex items-center justify-between gap-2 px-4 py-2.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 shadow-sm transition-colors min-w-[140px]"
                  >
                    <div className="flex items-center gap-2">
                      {/* <Filter className="w-4 h-4 text-gray-500" /> */}
                      <img className="w-4 h-4" src={img} alt="" />
                      <span className="text-sm font-medium text-gray-700">
                        {currentLabel}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-gray-500 transition-transform ${
                        dropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {dropdownOpen && (
                    <div className="absolute right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-xl z-50 min-w-[200px]">
                      <div className="py-1">
                        {dateOptions.map((item) => (
                          <button
                            key={item.value}
                            onClick={() => handleDateChange(item.value)}
                            className={`w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 flex items-center justify-between ${
                              selectedDateFilter === item.value
                                ? "bg-blue-50 text-blue-600"
                                : "text-gray-700"
                            }`}
                          >
                            <span>{item.label}</span>
                            {selectedDateFilter === item.value && (
                              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <div>
                  <Link
                    to="create-transport-request"
                    className="flex items-center gap-2 px-4 py-2.5 
             bg-[#0250A9] text-white 
             rounded-lg shadow-md 
             hover:bg-[#0366d6] hover:shadow-lg 
             focus:outline-none focus:ring-2 focus:ring-[#0250A9] focus:ring-offset-2 
             transition-all duration-200 ease-in-out"
                  >
                    <Plus className="w-4 h-4" />
                    <span className="text-sm font-medium">
                      Create New Request
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SelDasFilter;
