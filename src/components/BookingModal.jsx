import React from "react";

const BookingModal = ({ isOpen, room, onClose, searchFilters }) => {
  const [bookingData, setBookingData] = useState({
    date: searchFilters?.date || '',
    startTime: searchFilters?.startTime || '',
    endTime: searchFilters?.endTime || '',
    title: '',
    description: ''
  });

  const handleInputChange = (field, value) => {
    setBookingData(prev => ({ ...prev, [field]: value }));
  };

  const handleCheckAvailability = () => {
    alert('Checking availability...');
  };

  const handleConfirmBooking = () => {
    alert('Booking confirmed!');
    onClose();
  };

  if (!isOpen || !room) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-semibold">Book {room.name}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-6">
          <div className="mb-6">
            <h3 className="text-lg font-medium mb-3">Room Details</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p><strong>Room:</strong> {room.name}</p>
              <p><strong>Building:</strong> {room.building}</p>
              <p><strong>Floor:</strong> {room.floor}</p>
              <p><strong>Capacity:</strong> {room.capacity}</p>
              <p><strong>Type:</strong> {room.type}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <Input
              label="Date"
              type="date"
              value={bookingData.date}
              onChange={(e) => handleInputChange('date', e.target.value)}
              required
            />
            <Input
              label="Start Time"
              type="time"
              value={bookingData.startTime}
              onChange={(e) => handleInputChange('startTime', e.target.value)}
              required
            />
            <Input
              label="End Time"  
              type="time"
              value={bookingData.endTime}
              onChange={(e) => handleInputChange('endTime', e.target.value)}
              required
            />
          </div>

          <Input
            label="Booking Title"
            value={bookingData.title}
            onChange={(e) => handleInputChange('title', e.target.value)}
            placeholder="e.g., Software Engineering Lecture"
            required
          />

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              value={bookingData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Additional details about the booking..."
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div className="flex gap-3">
            <Button onClick={handleCheckAvailability} variant="secondary">
              Check Availability
            </Button>
            <Button onClick={onClose} variant="danger">
              Cancel
            </Button>
            <Button onClick={handleConfirmBooking} variant="success">
              Confirm Booking
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;