import React from "react";

const RoomCard = ({ room, onBookRoom }) => (
  <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow">
    <h3 className="text-lg font-semibold text-gray-800 mb-2">{room.name}</h3>
    <div className="space-y-2 mb-4">
      <div className="flex items-center text-gray-600">
        <Building className="w-4 h-4 mr-2" />
        <span className="text-sm">Building: {room.building}</span>
      </div>
      <div className="flex items-center text-gray-600">
        <MapPin className="w-4 h-4 mr-2" />
        <span className="text-sm">Floor: {room.floor}</span>
      </div>
      <div className="flex items-center text-gray-600">
        <Users className="w-4 h-4 mr-2" />
        <span className="text-sm">Capacity: {room.capacity}</span>
      </div>
    </div>
    <Button onClick={() => onBookRoom(room)} variant="primary" className="w-full">
      Book Room
    </Button>
  </div>
);

export default RoomCard;