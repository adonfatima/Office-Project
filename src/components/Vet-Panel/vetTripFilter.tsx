// VetTripFilter.tsx - Simplified version
import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface VetTripFilterProps {
  onFilterChange: (filters: { search?: string; date?: string }) => void;
  searchValue: string;
  onSearchChange: (value: string) => void;
  dateValue: string;
  onDateChange: (value: string) => void;
}

const VetTripFilter: React.FC<VetTripFilterProps> = ({
  onFilterChange,
  searchValue,
  onSearchChange,
  dateValue,
  onDateChange,
}) => {
  const handleSearchChange = (value: string) => {
    onSearchChange(value);
    onFilterChange({ search: value });
  };

  const handleDateChange = (value: string) => {
    onDateChange(value);
    onFilterChange({ date: value });
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 w-full">
      {/* Date Filter */}
      <div className="w-full sm:w-[200px]">
        <Select value={dateValue} onValueChange={handleDateChange}>
          <SelectTrigger className="w-full cursor-pointer">
            <SelectValue placeholder="Select Date" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All</SelectItem>
            <SelectItem value="TODAY">Today</SelectItem>
            <SelectItem value="THIS_WEEK">This Week</SelectItem>
            <SelectItem value="LAST_WEEK">Last Week</SelectItem>
            <SelectItem value="THIS_MONTH">This Month</SelectItem>
            <SelectItem value="LAST_MONTH">Last Month</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Search Input */}
      <div className="w-full sm:w-[300px]">
        <input
          type="text"
          placeholder="Search..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          value={searchValue}
          onChange={(e) => handleSearchChange(e.target.value)}
        />
      </div>
    </div>
  );
};

export default VetTripFilter;
