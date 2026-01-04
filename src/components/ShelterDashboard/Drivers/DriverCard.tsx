import { MapPin, Phone, Mail, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { AssignTripModal } from "./AssignTripModal";
import { useState } from "react";

interface DriverCardProps {
  name: string;
  trips: number;
  rating: number;
  status: string;
  image: string;
  location: string;
  specialization: string;
  phone: string;
  email: string;
  driverId: string;
  vehicleCapacity?: number;
  yearsOfExperience?: number;
}

const DriverCard = ({
  name,
  trips,
  rating,
  status,
  driverId,
  image,
  location,
  specialization,
  phone,
  email,
}: DriverCardProps) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white rounded-2xl border border-[#CED4DA] shadow-sm p-5 w-full max-w-md">
      {/* Header */}
      <div className="flex items-start gap-4">
        <img
          src={image}
          alt={name}
          className="w-16 h-16 rounded-xl object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://via.placeholder.com/150";
          }}
        />

        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">
              {status}
            </span>
          </div>

          <p className="text-sm text-gray-500 mt-1">{trips} trips</p>
        </div>

        <div className="flex items-center gap-1 text-sm font-medium text-gray-700">
          <Star className="w-4 h-4 text-orange-400 fill-orange-400" />
          {rating}
        </div>
      </div>

      {/* Info */}
      <div className="mt-5 grid grid-cols-2 gap-y-3 text-sm">
        <div className="flex items-center gap-2 text-gray-600">
          <MapPin className="w-4 h-4 text-blue-600" />
          {location}
        </div>

        <div>
          <p className="text-blue-600 font-medium">Specialization</p>
          <p className="text-gray-700">{specialization}</p>
        </div>

        <div className="flex items-center gap-2 text-gray-600">
          <Phone className="w-4 h-4 text-blue-600" />
          {phone}
        </div>

        <div className="flex items-center gap-2 text-gray-600">
          <Mail className="w-4 h-4 text-blue-600" />
          {email}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-6 flex gap-3">
        <button
          onClick={() => setOpen(true)}
          className="flex-1 bg-blue-700 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-800 transition"
        >
          Assign Trip
        </button>

        <Link
          to={`/shelter-dashboard/drivers/${encodeURIComponent(
            name
          )}?driverId=${driverId}`}
          className="px-4 py-2 flex-1 text-center border cursor-pointer border-blue-600 text-blue-600 rounded-xl hover:bg-[#0250A9] hover:text-white transition  sm:w-auto font-medium whitespace-nowrap"
        >
          View Details
        </Link>
      </div>
      <AssignTripModal
        name={name}
        driverId={driverId}
        open={open}
        onOpenChange={setOpen}
        onAssign={(id) => {
          console.log("Assigned request:", id);
          setOpen(false);
        }}
      />
    </div>
  );
};

export default DriverCard;
