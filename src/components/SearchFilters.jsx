import React from "react";

const SearchFilters = ({ filters, onFilterChange, onSearch }) => {
  const roomTypes = [
    { value: 'lecture', label: 'Lecture Hall' },
    { value: 'lab', label: 'Computer Lab' },
    { value: 'tutorial', label: 'Tutorial Room' },
    { value: 'meeting', label: 'Meeting Room' }
  ];

  const buildings = [
    { value: 'main', label: 'Main Building' },
    { value: 'it', label: 'IT Building' },
    { value: 'engineering', label: 'Engineering Block' },
    { value: 'business', label: 'Business School' }
  ];

  const locations = [
    { value: 'colombo', label: 'Colombo Campus' },
    { value: 'kandy', label: 'Kandy Campus' },
    { value: 'galle', label: 'Galle Campus' }
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Input
          label="Date"
          type="date"
          value={filters.date}
          onChange={(e) => onFilterChange('date', e.target.value)}
          required
        />
        <Input
          label="Start Time"
          type="time"
          value={filters.startTime}
          onChange={(e) => onFilterChange('startTime', e.target.value)}
          required
        />
        <Input
          label="End Time"
          type="time"
          value={filters.endTime}
          onChange={(e) => onFilterChange('endTime', e.target.value)}
          required
        />
        <Input
          label="Max Capacity"
          type="number"
          value={filters.maxCapacity}
          onChange={(e) => onFilterChange('maxCapacity', e.target.value)}
          placeholder="e.g., 50"
        />
        <Select
          label="Room Type"
          value={filters.roomType}
          onChange={(e) => onFilterChange('roomType', e.target.value)}
          options={roomTypes}
          placeholder="Select room type"
        />
        <Select
          label="Building"
          value={filters.building}
          onChange={(e) => onFilterChange('building', e.target.value)}
          options={buildings}
          placeholder="Select building"
        />
        <Select
          label="Location"
          value={filters.location}
          onChange={(e) => onFilterChange('location', e.target.value)}
          options={locations}
          placeholder="Select location"
        />
        <div className="flex items-end">
          <Button onClick={onSearch} className="w-full">
            <Search className="w-4 h-4 mr-2" />
            Search
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SearchFilters;