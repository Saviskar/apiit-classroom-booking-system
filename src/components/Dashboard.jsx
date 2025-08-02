import React from "react";

const Dashboard = ({ activeTab, onTabChange }) => {
  const [searchFilters, setSearchFilters] = useState({
    date: '',
    startTime: '',
    endTime: '',
    maxCapacity: '',
    roomType: '',
    building: '',
    location: ''
  });

  const [availableRooms, setAvailableRooms] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);

  // Sample room data
  const sampleRooms = [
    { id: 1, name: 'LH-101', building: 'Main Building', floor: '1st Floor', capacity: 120, type: 'Lecture Hall' },
    { id: 2, name: 'LAB-204', building: 'IT Building', floor: '2nd Floor', capacity: 30, type: 'Computer Lab' },
    { id: 3, name: 'TR-305', building: 'Main Building', floor: '3rd Floor', capacity: 25, type: 'Tutorial Room' },
    { id: 4, name: 'LH-201', building: 'Engineering Block', floor: '2nd Floor', capacity: 80, type: 'Lecture Hall' },
    { id: 5, name: 'LAB-102', building: 'IT Building', floor: '1st Floor', capacity: 40, type: 'Computer Lab' },
    { id: 6, name: 'MR-401', building: 'Business School', floor: '4th Floor', capacity: 15, type: 'Meeting Room' }
  ];

  const handleFilterChange = (field, value) => {
    setSearchFilters(prev => ({ ...prev, [field]: value }));
  };

  const handleSearch = () => {
    // Simple filtering logic - in real app, this would be an API call
    let filtered = sampleRooms;
    
    if (searchFilters.maxCapacity) {
      filtered = filtered.filter(room => room.capacity >= parseInt(searchFilters.maxCapacity));
    }
    if (searchFilters.roomType) {
      filtered = filtered.filter(room => room.type.toLowerCase().includes(searchFilters.roomType));
    }
    if (searchFilters.building) {
      filtered = filtered.filter(room => room.building.toLowerCase().includes(searchFilters.building));
    }
    
    setAvailableRooms(filtered);
  };

  const handleBookRoom = (room) => {
    setSelectedRoom(room);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedRoom(null);
  };

  if (activeTab === 'my-schedule') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">My Schedule</h1>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600">Your upcoming bookings will appear here.</p>
        </div>
      </div>
    );
  }

  if (activeTab === 'timetable') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Timetable</h1>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600">Academic timetable will be displayed here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Find Rooms</h1>
      
      <SearchFilters
        filters={searchFilters}
        onFilterChange={handleFilterChange}
        onSearch={handleSearch}
      />

      {availableRooms.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Available Rooms ({availableRooms.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableRooms.map(room => (
              <RoomCard
                key={room.id}
                room={room}
                onBookRoom={handleBookRoom}
              />
            ))}
          </div>
        </div>
      )}

      <BookingModal
        isOpen={isModalOpen}
        room={selectedRoom}
        onClose={handleCloseModal}
        searchFilters={searchFilters}
      />
    </div>
  );
};

export default Dashboard;