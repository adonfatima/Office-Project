import React from "react";
import { 
  X, 
  MapPin, 
  Calendar, 
  Clock, 
  Package, 
  User, 
  Phone, 
  Mail, 
  Shield,
  Stethoscope,
  Home,
  FileText,
  Map
} from "lucide-react";
import { useGetTransportByIdQuery } from "@/redux/features/trips/driverTripHistoryApi";
import { TransportPriority, TransportStatus } from "@/redux/types/driverTripHistoryTypes";

interface TripDetailsDialogProps {
  tripId: string;
  onClose: () => void;
}

const TripDetailsDialog: React.FC<TripDetailsDialogProps> = ({ tripId, onClose }) => {
  const { data, isLoading, error } = useGetTransportByIdQuery(tripId);

  const getPriorityColor = (priority: TransportPriority) => {
    switch (priority) {
      case "HIGH": return "bg-[#DD3A2D] text-white";
      case "MEDIUM": return "bg-[#F39C12] text-white";
      case "LOW": return "bg-gray-100 text-gray-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusColor = (status: TransportStatus) => {
    switch (status) {
      case "COMPLETED": return "bg-green-100 text-green-700";
      case "IN_TRANSIT": return "bg-yellow-100 text-yellow-700";
      case "CANCELLED": return "bg-red-100 text-red-700";
      case "ACCEPTED": return "bg-blue-100 text-blue-700";
      case "PENDING": return "bg-gray-100 text-gray-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short'
    });
  };

  const formatDateShort = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
        <div className="bg-white rounded-lg w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative">
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
        <div className="bg-white rounded-lg w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 cursor-pointer z-10"
          >
            <X className="w-6 h-6 text-gray-500 hover:text-gray-700" />
          </button>
          <div className="text-center py-8">
            <p className="text-red-500">Error loading trip details. Please try again.</p>
          </div>
        </div>
      </div>
    );
  }

  const trip = data?.data;

  if (!trip) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      <div className="bg-white rounded-lg w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 cursor-pointer z-10 bg-white rounded-full p-2 shadow-md hover:bg-gray-50 transition-colors"
        >
          <X className="w-5 h-5 text-gray-500 hover:text-gray-700" />
        </button>

        <div className="space-y-6">
          {/* Header */}
          <div className="border-b pb-4">
            <h2 className="text-2xl font-bold text-gray-900">Trip Details</h2>
            <p className="text-gray-600 mt-1">Complete information about the transport</p>
          </div>

          {/* Trip Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      {trip.animal?.name}
                    </h3>
                    <p className="text-gray-600 mt-1">
                      {trip.animal?.species} • {trip.animal?.breed}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(trip.status)}`}>
                      {trip.status.replace('_', ' ')}
                    </span>
                    <span className={`px-3 py-1 text-sm font-medium rounded ${getPriorityColor(trip.priority)}`}>
                      {trip.priority}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Trip ID</h4>
              <p className="text-gray-600 font-mono text-sm truncate">{trip.id}</p>
            </div>
          </div>

          {/* Animal Information */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Package className="w-5 h-5 text-blue-600" />
              Animal Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="font-medium text-gray-900">{trip.animal?.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Species</p>
                <p className="font-medium text-gray-900">{trip.animal?.species}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Breed</p>
                <p className="font-medium text-gray-900">{trip.animal?.breed}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Gender</p>
                <p className="font-medium text-gray-900">{trip.animal?.gender}</p>
              </div>
              <div className="col-span-full">
                <p className="text-sm text-gray-500">Animal Status</p>
                <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(trip.animal?.status as TransportStatus)}`}>
                  {trip.animal?.status?.replace('_', ' ')}
                </span>
              </div>
            </div>
          </div>

          {/* Locations */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                Pick-up Location
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="font-medium text-gray-900">{trip.route?.from?.location}</p>
                </div>
                <div className="text-sm text-gray-500">
                  <p>Coordinates:</p>
                  <p className="font-mono">
                    Lat: {trip.route?.from?.latitude?.toFixed(6)}, 
                    Lng: {trip.route?.from?.longitude?.toFixed(6)}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-green-600" />
                Drop-off Location
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="font-medium text-gray-900">{trip.route?.to?.location}</p>
                </div>
                <div className="text-sm text-gray-500">
                  <p>Coordinates:</p>
                  <p className="font-mono">
                    Lat: {trip.route?.to?.latitude?.toFixed(6)}, 
                    Lng: {trip.route?.to?.longitude?.toFixed(6)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Schedule & Driver Information */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Schedule */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Schedule
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-500">Transport Date & Time</p>
                  <p className="font-medium text-gray-900">{formatDate(trip.transportDate)}</p>
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <Clock className="w-4 h-4" />
                  <p className="text-sm">Created: {formatDateShort(trip.createdAt)}</p>
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <Clock className="w-4 h-4" />
                  <p className="text-sm">Last Updated: {formatDateShort(trip.updatedAt)}</p>
                </div>
              </div>
            </div>

            {/* Driver Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <User className="w-5 h-5 text-blue-600" />
                Driver Information
              </h3>
              {trip.driver ? (
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-500">Driver Name</p>
                    <p className="font-medium text-gray-900">{trip.driver.name}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <p className="font-medium text-gray-900">{trip.driver.phone}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-400" />
                    <p className="font-medium text-gray-900">{trip.driver.email}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-2">
                    <div>
                      <p className="text-sm text-gray-500">Vehicle Type</p>
                      <p className="font-medium text-gray-900">{trip.driver.vehicleType}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Experience</p>
                      <p className="font-medium text-gray-900">{trip.driver.yearsOfExperience} years</p>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-gray-500 text-sm">No driver assigned yet</p>
              )}
            </div>
          </div>

          {/* Shelter & Medical Information */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Shelter Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Home className="w-5 h-5 text-blue-600" />
                Shelter Information
              </h3>
              {trip.shelter ? (
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-500">Shelter Name</p>
                    <p className="font-medium text-gray-900">{trip.shelter.name}</p>
                  </div>
                  {trip.shelter.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <p className="font-medium text-gray-900">{trip.shelter.phone}</p>
                    </div>
                  )}
                  {trip.shelter.address && (
                    <div>
                      <p className="text-sm text-gray-500">Address</p>
                      <p className="font-medium text-gray-900">{trip.shelter.address}</p>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-gray-500 text-sm">No shelter information</p>
              )}
            </div>

            {/* Medical Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Stethoscope className="w-5 h-5 text-blue-600" />
                Medical Information
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-500">Vet Clearance Required</p>
                  <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                    trip.vetClearanceRequired 
                      ? "bg-green-100 text-green-700" 
                      : "bg-gray-100 text-gray-700"
                  }`}>
                    {trip.vetClearanceRequired ? "Yes" : "No"}
                  </span>
                </div>
                {trip.vetClearanceType && (
                  <div>
                    <p className="text-sm text-gray-500">Clearance Type</p>
                    <p className="font-medium text-gray-900">{trip.vetClearanceType}</p>
                  </div>
                )}
                {trip.vet && (
                  <div>
                    <p className="text-sm text-gray-500">Vet Assigned</p>
                    <p className="font-medium text-gray-900">{trip.vet.name}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Transport Notes */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                Transport Notes
              </h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700 whitespace-pre-wrap">
                  {trip.transportNote || "No special notes provided"}
                </p>
              </div>
            </div>

            {/* Bonded Pair */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-600" />
                Bonded Pair
              </h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700">
                  {trip.bondedPair ? "Yes, traveling with bonded pair" : "No bonded pair"}
                </p>
              </div>
            </div>
          </div>

          {/* Timeline */}
          {trip.timeline && trip.timeline.length > 0 && (
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Map className="w-5 h-5 text-blue-600" />
                Transport Timeline
              </h3>
              <div className="space-y-3">
                {trip.timeline.map((event, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="flex-shrink-0">
                      <div className={`w-3 h-3 rounded-full mt-1 ${
                        event.status === 'COMPLETED' ? 'bg-green-500' :
                        event.status === 'IN_TRANSIT' ? 'bg-yellow-500' :
                        event.status === 'CANCELLED' ? 'bg-red-500' :
                        event.status === 'ACCEPTED' ? 'bg-blue-500' :
                        'bg-gray-500'
                      }`}></div>
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                        <p className="font-medium text-gray-900">
                          {event.status.replace('_', ' ')}
                        </p>
                        <p className="text-sm text-gray-500">
                          {formatDateShort(event.changedAt)}
                        </p>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{event.note}</p>
                      {event.latitude && event.longitude && (
                        <p className="text-xs text-gray-500 mt-1 font-mono">
                          Location: {event.latitude?.toFixed(6)}, {event.longitude?.toFixed(6)}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TripDetailsDialog;


// import React from "react";
// import { X, MapPin, Calendar, Clock, Package, User, Car, Phone, Mail } from "lucide-react";
// import { useGetTransportByIdQuery } from "@/redux/features/trips/driverTripHistoryApi";
// import { TransportPriority, TransportStatus } from "@/redux/types/driverTripHistoryTypes";

// interface TripDetailsDialogProps {
//   tripId: string;
//   onClose: () => void;
// }

// const TripDetailsDialog: React.FC<TripDetailsDialogProps> = ({ tripId, onClose }) => {
//   const { data, isLoading, error } = useGetTransportByIdQuery(tripId);

//   const getPriorityColor = (priority: TransportPriority) => {
//     switch (priority) {
//       case "HIGH": return "bg-[#DD3A2D] text-white";
//       case "MEDIUM": return "bg-[#F39C12] text-white";
//       case "LOW": return "bg-gray-100 text-gray-700";
//       default: return "bg-gray-100 text-gray-700";
//     }
//   };

//   const getStatusColor = (status: TransportStatus) => {
//     switch (status) {
//       case "COMPLETED": return "bg-green-100 text-green-700";
//       case "IN_TRANSIT": return "bg-yellow-100 text-yellow-700";
//       case "CANCELLED": return "bg-red-100 text-red-700";
//       case "ACCEPTED": return "bg-blue-100 text-blue-700";
//       case "PENDING": return "bg-gray-100 text-gray-700";
//       default: return "bg-gray-100 text-gray-700";
//     }
//   };

//   const formatDate = (dateString: string) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'long',
//       day: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit'
//     });
//   };

//   if (isLoading) {
//     return (
//       <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
//         <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative">
//           <div className="flex justify-center items-center h-64">
//             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
//         <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative">
//           <button
//             onClick={onClose}
//             className="absolute top-4 right-4 cursor-pointer z-10"
//           >
//             <X className="w-6 h-6 text-gray-500 hover:text-gray-700" />
//           </button>
//           <div className="text-center py-8">
//             <p className="text-red-500">Error loading trip details. Please try again.</p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   const trip = data?.data;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
//       <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative">
//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 cursor-pointer z-10"
//         >
//           <X className="w-6 h-6 text-gray-500 hover:text-gray-700" />
//         </button>

//         <div className="space-y-6">
//           {/* Header */}
//           <div className="border-b pb-4">
//             <h2 className="text-2xl font-bold text-gray-900">Trip Details</h2>
//             <p className="text-gray-600 mt-1">Complete information about the transport</p>
//           </div>

//           {/* Trip Overview */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             <div className="col-span-2">
//               <div className="bg-gray-50 rounded-lg p-4">
//                 <div className="flex items-start justify-between">
//                   <div>
//                     <h3 className="text-xl font-semibold text-gray-900">
//                       {trip?.animal}
//                     </h3>
//                     <p className="text-gray-600 mt-1">Animal Transport</p>
//                   </div>
//                   <div className="flex gap-2">
//                     <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(trip?.status!)}`}>
//                       {trip?.status?.replace('_', ' ')}
//                     </span>
//                     <span className={`px-3 py-1 text-sm font-medium rounded-[4px] ${getPriorityColor(trip?.priority!)}`}>
//                       {trip?.priority}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="bg-blue-50 rounded-lg p-4">
//               <h4 className="font-semibold text-gray-900 mb-2">Trip ID</h4>
//               <p className="text-gray-600 font-mono">{trip?.id}</p>
//             </div>
//           </div>

//           {/* Trip Details Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {/* Locations */}
//             <div className="space-y-4">
//               <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
//                 <MapPin className="w-5 h-5 text-blue-600" />
//                 Locations
//               </h3>
//               <div className="space-y-3">
//                 <div>
//                   <p className="text-sm text-gray-500">Pick-up Location</p>
//                   <p className="font-medium text-gray-900">{trip?.pickUpLocation}</p>
//                 </div>
//                 <div>
//                   <p className="text-sm text-gray-500">Drop-off Location</p>
//                   <p className="font-medium text-gray-900">{trip?.dropOffLocation}</p>
//                 </div>
//               </div>
//             </div>

//             {/* Schedule */}
//             <div className="space-y-4">
//               <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
//                 <Calendar className="w-5 h-5 text-blue-600" />
//                 Schedule
//               </h3>
//               <div className="space-y-3">
//                 <div>
//                   <p className="text-sm text-gray-500">Transport Date & Time</p>
//                   <p className="font-medium text-gray-900">{formatDate(trip?.transportDate!)}</p>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <Clock className="w-4 h-4 text-gray-400" />
//                   <p className="text-sm text-gray-500">
//                     Estimated Duration: {trip?.estimatedDuration}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Animal Information */}
//           <div className="bg-gray-50 rounded-lg p-4">
//             <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
//               <Package className="w-5 h-5 text-blue-600" />
//               Animal Information
//             </h3>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//               <div>
//                 <p className="text-sm text-gray-500">Species</p>
//                 <p className="font-medium text-gray-900">{trip?.animalSpecies}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Weight</p>
//                 <p className="font-medium text-gray-900">{trip?.animalWeight} kg</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Special Requirements</p>
//                 <p className="font-medium text-gray-900">{trip?.specialRequirements || "None"}</p>
//               </div>
//             </div>
//           </div>

//           {/* Contact Information */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {/* Sender */}
//             <div className="border rounded-lg p-4">
//               <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
//                 <User className="w-5 h-5 text-blue-600" />
//                 Sender Information
//               </h3>
//               <div className="space-y-3">
//                 <div>
//                   <p className="text-sm text-gray-500">Name</p>
//                   <p className="font-medium text-gray-900">{trip?.senderName}</p>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <Phone className="w-4 h-4 text-gray-400" />
//                   <p className="font-medium text-gray-900">{trip?.senderPhone}</p>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <Mail className="w-4 h-4 text-gray-400" />
//                   <p className="font-medium text-gray-900">{trip?.senderEmail}</p>
//                 </div>
//               </div>
//             </div>

//             {/* Receiver */}
//             <div className="border rounded-lg p-4">
//               <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
//                 <User className="w-5 h-5 text-blue-600" />
//                 Receiver Information
//               </h3>
//               <div className="space-y-3">
//                 <div>
//                   <p className="text-sm text-gray-500">Name</p>
//                   <p className="font-medium text-gray-900">{trip?.receiverName}</p>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <Phone className="w-4 h-4 text-gray-400" />
//                   <p className="font-medium text-gray-900">{trip?.receiverPhone}</p>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <Mail className="w-4 h-4 text-gray-400" />
//                   <p className="font-medium text-gray-900">{trip?.receiverEmail}</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Additional Information */}
//           <div className="border-t pt-6">
//             <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
//               <Car className="w-5 h-5 text-blue-600" />
//               Additional Information
//             </h3>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//               <div>
//                 <p className="text-sm text-gray-500">Vehicle Type</p>
//                 <p className="font-medium text-gray-900">{trip?.vehicleType || "Standard"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Distance</p>
//                 <p className="font-medium text-gray-900">{trip?.distance || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Fare</p>
//                 <p className="font-medium text-gray-900">${trip?.fare || "0.00"}</p>
//               </div>
//             </div>
//             {trip?.notes && (
//               <div className="mt-4">
//                 <p className="text-sm text-gray-500 mb-2">Notes</p>
//                 <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">{trip.notes}</p>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TripDetailsDialog;