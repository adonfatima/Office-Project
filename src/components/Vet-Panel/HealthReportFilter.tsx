import React, { useState } from "react";
import { Search, Calendar } from "lucide-react";

interface HealthReportFilterProps {
  onFilterChange: (filters: { search?: string; dateFilter?: string }) => void;
  initialValues?: {
    search?: string;
    dateFilter?: string;
  };
}

const HealthReportFilter: React.FC<HealthReportFilterProps> = ({
  onFilterChange,
  initialValues,
}) => {
  const [search, setSearch] = useState(initialValues?.search ?? "");
  const [dateFilter, setDateFilter] = useState(
    initialValues?.dateFilter ?? "ALL"
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearch(value);
    onFilterChange({ search: value, dateFilter });
  };

  const handleDateFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setDateFilter(value);
    onFilterChange({ search, dateFilter: value });
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 w-full">
      {/* Search Input */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          value={search}
          onChange={handleSearchChange}
          placeholder="Search reports by animal name, report type, or notes..."
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
        />
      </div>

      {/* Date Filter */}
      <div className="relative">
        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        <select
          value={dateFilter}
          onChange={handleDateFilterChange}
          className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none appearance-none bg-white min-w-[150px]"
        >
          <option value="ALL">All Time</option>
          <option value="TODAY">Today</option>
          <option value="THIS_WEEK">This Week</option>
          <option value="LAST_WEEK">Last Week</option>
          <option value="THIS_MONTH">This Month</option>
          <option value="LAST_MONTH">Last Month</option>
        </select>
      </div>
    </div>
  );
};

export default HealthReportFilter;
