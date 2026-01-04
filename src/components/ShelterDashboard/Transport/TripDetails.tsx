/* eslint-disable @typescript-eslint/no-explicit-any */
// import React from 'react';
// import { Briefcase, Heart, MessageSquare, Truck, Check } from 'lucide-react';

// // --- 1. Reusable DataField Component ---
// interface DataFieldProps {
//   label: string;
//   value: React.ReactNode; // Use React.ReactNode to allow for JSX (like the green check status)
//   className?: string;
// }

// const DataField: React.FC<DataFieldProps> = ({ label, value, className = '' }) => (
//   <div className={`flex flex-col ${className}`}>
//     <span className="text-sm font-medium text-gray-500">{label}</span>
//     {/* Ensure value is wrapped in a span for consistent styling if it's not a React element already */}
//     <span className="text-base text-gray-900 mt-0.5">{value}</span>
//   </div>
// );

// // --- 2. Reusable Card Component ---
// interface CardProps {
//   title: string;
//   icon: React.ElementType;
//   children: React.ReactNode;
// }

// const Card: React.FC<CardProps> = ({ title, icon: Icon, children }) => (
//   <div className="bg-white shadow-md rounded-xl p-6 border border-gray-100">
//     <div className="flex items-center space-x-3 text-gray-900 mb-4">
//       <Icon className="w-5 h-5 text-blue-600" />
//       <h3 className="text-lg font-semibold">{title}</h3>
//     </div>
//     {children}
//   </div>
// );

// // --- 3. Main TripDetails Component ---
// const TripDetails: React.FC = () => {
//   return (
//     <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 min-h-screen">
      
//       {/* 1. Header Section */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-3 sm:space-y-0">
//         <div className="flex items-center space-x-3">
//           <h1 className="text-xl font-semibold text-gray-900">
//             Trip Details
//           </h1>
//           <span className="text-base text-gray-500 font-medium">TR-001 • Max (Golden Retriever)</span>
//         </div>
        
//         <div className="flex items-center space-x-2">
//           {/* Status Badges */}
//           <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 border border-yellow-200">In Transit</span>
//           <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 border border-red-200">High</span>
          
//           {/* Action Buttons */}
//           <button className="text-blue-600 font-semibold border border-blue-600 rounded-lg px-3 py-1.5 text-sm hover:bg-blue-50 transition">
//             Track trip
//           </button>
//           <button className="bg-green-600 text-white font-semibold rounded-lg px-3 py-1.5 text-sm hover:bg-green-700 transition flex items-center">
//             <Check className="w-4 h-4 mr-1"/> Mark as Completed
//           </button>
//         </div>
//       </div>

//       {/* 2. Trip Progress Section (Full Width) */}
//       <div className="bg-white shadow-md rounded-xl p-5 mb-6 border border-gray-100">
//         <div className="flex items-center space-x-3 text-blue-600 mb-3">
//           <Briefcase className="w-5 h-5" />
//           <h2 className="text-base font-semibold">Trip Progress</h2>
//           <span className="ml-auto text-base font-medium text-gray-700">65% Complete</span>
//         </div>
//         <div className="h-2 bg-gray-200 rounded-full">
//           <div 
//             className="h-2 bg-blue-600 rounded-full" 
//             style={{ width: '65%' }} // Dynamic width based on progress
//           ></div>
//         </div>
//         <div className="flex justify-between text-xs mt-2 text-gray-600">
//           <span>8.2 miles remaining</span>
//           <span>ETA: 11:30 AM</span>
//         </div>
//       </div>
      
//       {/* 3. Main Content Grid (Responsive Layout) */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
//         {/* Left Column (Animal and Transport Notes - lg:col-span-2) */}
//         <div className="lg:col-span-2 space-y-6">
          
//           {/* Animal Information Card */}
//           <Card icon={Heart} title="Animal Information">
//             <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-5 gap-y-6">
//               <DataField label="Animal Name" value="Max" />
//               <DataField label="Species" value="Dog" />
//               <DataField label="Breed" value="Golden Retriever" />
//               <DataField label="Age" value="3 Years" />
//               <DataField label="Weight" value="65 lbs" />
//               <DataField label="Sex" value="Male" />
//               <DataField label="Special Needs" value="N/A" />
//             </div>
            
//             <div className="mt-6 pt-6 border-t border-gray-100">
//               <h4 className="text-sm font-medium text-gray-500 mb-1">Medical Notes</h4>
//               <p className="text-base text-gray-900">
//                 Up to date on vaccinations. Requires heart medication twice daily.
//               </p>
//             </div>
//           </Card>
          
//           {/* Transport Notes Card */}
//           <Card icon={Truck} title="Transport Notes">
//             <p className="text-base text-gray-900 mb-3">
//               Animal is calm and friendly. Requires water break every 2 hours. Climate-controlled transport recommended.
//             </p>
//             <blockquote className="bg-blue-50 border-l-4 border-blue-400 p-3 text-sm text-gray-700 rounded-sm">
//               <span className="font-semibold text-blue-600">Handler notes:</span> Max prefers gentle handling and responds well to treats.
//             </blockquote>
//           </Card>
          
//         </div>
        
//         {/* Right Column (Shelter Contact and Health - lg:col-span-1) */}
//         <div className="lg:col-span-1 space-y-6">
          
//           {/* Shelter Contact Information Card */}
//           <Card icon={MessageSquare} title="Shelter Contact Information">
//             <div className="space-y-4">
//               <DataField label="Shelter Name" value="Metro Animal Haven" />
//               <DataField label="Contact Person Name" value="Sarah Watson" />
//               <DataField label="Email" value="sarah.j@pawtransit.com" />
//               <DataField label="Phone Number" value="+1 245 678 123" />
//               <DataField label="Address" value="1450 Oak Street, Sunnyvale, CA 94086" />
              
//               <button className="w-full bg-blue-600 text-white font-semibold rounded-lg px-4 py-3 hover:bg-blue-700 mt-4 flex items-center justify-center transition">
//                 <MessageSquare className="w-5 h-5 mr-2" /> Message Shelter
//               </button>
//             </div>
//           </Card>

//           {/* Animal Health Overview Card */}
//           <Card icon={Heart} title="Animal Health Overview">
//             <div className="grid grid-cols-2 gap-x-5 gap-y-6">
//               <DataField 
//                 label="Health Status" 
//                 value={
//                   <span className="text-green-600 font-semibold flex items-center">
//                     <Check className="w-4 h-4 mr-1"/> Approved
//                   </span>
//                 } 
//               />
//               <DataField label="Certified Date" value="December 1st, 2023" />
//               <DataField label="Vet's Name" value="Dr. John Doe" />
//               <DataField label="Vet's Address" value="New York Animal Clinic" />
//             </div>
            
//             <div className="mt-6 pt-6 border-t border-gray-100">
//               <h4 className="text-sm font-medium text-gray-500 mb-1">Special Notes</h4>
//               <p className="text-base text-gray-900">
//                 Animal must stay in crate for entire transport
//               </p>
//             </div>
//           </Card>
          
//         </div>
        
//       </div>
//     </div>
//   );
// };

// export default TripDetails;



import  { useState } from 'react';
import { Briefcase, Heart, MessageSquare, Truck, Check, X, MapPin, Eye,  } from 'lucide-react';

// --- Reusable DataField Component ---
interface DataFieldProps {
  label: string;
  value: React.ReactNode;
  className?: string;
}

const DataField: React.FC<DataFieldProps> = ({ label, value, className = '' }) => (
  <div className={`flex flex-col ${className}`}>
    <span className="text-sm font-medium text-gray-500">{label}</span>
    <span className="text-base text-gray-900 mt-0.5">{value}</span>
  </div>
);

// --- Reusable Card Component ---
interface CardProps {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, icon: Icon, children }) => (
  <div className="bg-white shadow-md rounded-xl p-6 border border-gray-100">
    <div className="flex items-center space-x-3 text-gray-900 mb-4">
      <Icon className="w-5 h-5 text-blue-600" />
      <h3 className="text-lg font-semibold">{title}</h3>
    </div>
    {children}
  </div>
);

import React, {  useEffect, useRef } from 'react';
import {

    Info,
} from 'lucide-react';


interface DataFieldProps {
    label: string;
    value: React.ReactNode;
}


interface CardProps {
    title: string;
    icon: React.ElementType;
    children: React.ReactNode;
}

const CONTAINER_IMG_PLACEHOLDER = 'https://via.placeholder.com/24/cccccc/000000?text=C';

// --- Types ---
interface RoutePoint {
    id: string;
    name: string;
    time: string;
    distance: string;
    status: 'completed' | 'current' | 'upcoming';
    lat: number;
    lng: number;
}

interface Update {
    id: string;
    message: string;
    time: string;
    type: 'temperature' | 'rest';
}

interface LiveTripTrackingProps {
    onClose: () => void;
}

// --- Live Trip Tracking Modal (LOCAL Component) ---
const LiveTripTracking: React.FC<LiveTripTrackingProps> = ({ onClose }) => {
    const mapContainer = useRef<HTMLDivElement>(null);
    const [mapLoaded, setMapLoaded] = useState(false);
console.log(mapLoaded);
    const routePoints: RoutePoint[] = [
        { id: '1', name: 'City Animal Shelter', time: '09:00 AM', distance: '0 mi', status: 'completed', lat: 40.8448, lng: -74.2591 },
        { id: '2', name: 'Interstate 5 Entrance', time: '09:15 AM', distance: '3.2 mi', status: 'completed', lat: 40.8521, lng: -74.2437 },
        { id: '3', name: 'Rest Stop - Mile 20', time: '10:25 AM', distance: '15.3 mi', status: 'completed', lat: 40.8341, lng: -74.1938 },
        { id: '4', name: 'Current Location', time: 'Live', distance: '23.5 mi', status: 'current', lat: 40.8174, lng: -74.1431 },
        { id: '5', name: 'Valley Animal Hospital', time: '10:30 AM (ETA)', distance: '31.7 mi', status: 'upcoming', lat: 40.7945, lng: -74.0949 },
    ];

    const updates: Update[] = [
        { id: '1', message: 'Vehicle climate control active - 72°F', time: '10:50 AM', type: 'temperature' },
        { id: '2', message: 'Rest stop completed - Animal hydrated', time: '10:45 AM', type: 'rest' },
    ];

    // MODIFIED: Added client-side check for window to support SSR
    useEffect(() => {
        if (typeof window === 'undefined') return; // Exit if not in browser environment

        // Load Leaflet library
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';
        document.head.appendChild(link);

        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';
        script.async = true;

        script.onload = () => {
            const L = (window as any).L;
            if (mapContainer.current && L && !(window as any).mapInstance) {
                const currentLocation = [40.8174, -74.1431];
                const map = L.map(mapContainer.current).setView(currentLocation, 11);
                (window as any).mapInstance = map; // Store map instance

                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    attribution: '© OpenStreetMap contributors',
                    maxZoom: 19,
                }).addTo(map);

                const routeCoordinates = routePoints.map((p) => [p.lat, p.lng]);
                L.polyline(routeCoordinates, { color: '#3b82f6', weight: 4, opacity: 0.8 }).addTo(map);

                routePoints.forEach((point) => {
                    let markerColor = '#6b7280';
                    if (point.status === 'completed') markerColor = '#10b981';
                    else if (point.status === 'current') markerColor = '#3b82f6';
                    else if (point.status === 'upcoming') markerColor = '#f59e0b';

                    const iconHtml = `<div style="
                        background-color: ${markerColor};
                        color: white;
                        width: 36px;
                        height: 36px;
                        border-radius: 50%;
                        border: 3px solid white;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-weight: bold;
                        font-size: 16px;
                        box-shadow: 0 2px 8px rgba(0,0,0,0.2);
                    ">${point.status === 'completed' ? '✓' : point.status === 'current' ? '▶' : ''}</div>`;

                    L.marker([point.lat, point.lng], {
                        icon: L.divIcon({ html: iconHtml, iconSize: [36, 36], className: '' }),
                    }).addTo(map).bindPopup(point.name);
                });

                setMapLoaded(true);
            }
        };

        document.head.appendChild(script);

        return () => {
            document.head.removeChild(link);
            document.head.removeChild(script);
            // Clean up map instance on unmount to prevent errors if component remounts
            if ((window as any).mapInstance) {
                (window as any).mapInstance.remove();
                delete (window as any).mapInstance;
            }
        };
    }, []);

    const getBackgroundClass = (type: string) => {
        switch (type) {
            case 'temperature':
                return 'bg-blue-50';
            case 'rest':
                return 'bg-green-50 border-green-200';
            default:
                return 'bg-gray-50 border-gray-200';
        }
    };

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl w-full max-w-6xl shadow-xl max-h-[90vh] overflow-y-auto flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Live Trip Tracking</h2>
                        <p className="text-sm text-gray-600">TR-001 • Max (Golden Retriever)</p>
                    </div>
                    <button onClick={onClose} className="p-2 cursor-pointer hover:bg-gray-100 rounded-lg transition">
                        <X size={24} className="text-gray-600" />
                    </button>
                </div>

                {/* Main Content */}
                <div className="p-6 grid grid-cols-1  gap-6">
                    {/* Left: Map */}
                    <div className="lg:col-span-2 space-y-4">
                        <div className="bg-gray-100 rounded-lg h-96 overflow-hidden">
                            <div ref={mapContainer} className="w-full h-full"></div>
                        </div>

                        {/* Trip Progress */}
                        <div className="bg-white rounded-lg shadow p-4">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-gray-900 text-base">Trip Progress</h3>
                                <span className="text-gray-900 font-semibold">68% Complete</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2.5 mb-3">
                                <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: '68%' }}></div>
                            </div>
                            <p className="text-gray-600 text-sm mb-4">8.2 miles remaining</p>
                        </div>
                    </div>

                    {/* Right: Route & Updates */}
                    <div className=" gap-4">
                        {/* Route Milestone */}
                        <div className="bg-white rounded-lg shadow p-4">
                            <h3 className="font-semibold text-gray-900 text-base mb-4 flex items-center gap-2">
                                <MapPin size={18} /> Route Milestone
                            </h3>
                            <div className="space-y-2 max-h-96 overflow-y-auto">
                                {routePoints.map((point) => (
                                    <div key={point.id} className="flex items-start gap-3">
                                        {/* Placeholder image for container/icon */}
                                        <img className="h-6 w-6" src={CONTAINER_IMG_PLACEHOLDER} alt="" />
                                        <div>
                                            <p className="font-semibold text-gray-900">{point.name}</p>
                                            <p className="text-gray-600 text-xs">{point.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Recent Updates */}
                        <div className="bg-white rounded-lg shadow p-4 max-h-96 overflow-y-auto">
                            <h3 className="font-semibold text-gray-900 text-base mb-4 flex items-center gap-2">
                                <Info size={18} className="text-blue-600" /> Recent Updates
                            </h3>
                            <div className="space-y-3">
                                {updates.map((update) => (
                                    <div key={update.id} className={`flex justify-between items-center p-3 rounded-lg border ${getBackgroundClass(update.type)}`}>
                                        <p className="text-sm font-medium">{update.message}</p>
                                        <p className="text-sm font-semibold opacity-80">{update.time}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="border-t border-gray-200 p-6 bg-gray-50 sticky bottom-0">
                    <button
                        onClick={onClose}
                        className="w-full bg-blue-600 cursor-pointer text-white py-3 rounded-lg cursor-pointer font-semibold hover:bg-blue-700 transition"
                    >
                        Close Tracking
                    </button>
                </div>
            </div>
        </div>
    );
};

// --- Mark as Completed Modal (LOCAL Component) ---
const MarkAsCompletedModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const [completed, setCompleted] = useState(false);

    if (completed) {
        return (
            <div className="fixed inset-0  bg-black/40 flex items-center justify-center p-4 z-50">
                <div className="bg-white rounded-xl max-w-md w-full shadow-xl">
                    {/* Success Content */}
                    <div className="p-8 text-center">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Check size={32} className="text-green-600" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Trip Completed!</h2>
                        <p className="text-gray-600 mb-6">
                            Max has been successfully delivered to New York Animal Clinic.
                        </p>

                        <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left space-y-3">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Total Distance:</span>
                                <span className="font-semibold">3.2 miles</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Duration:</span>
                                <span className="font-semibold">45 minutes</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Completed At:</span>
                                <span className="font-semibold">11:30 AM</span>
                            </div>
                        </div>

                        <button
                            onClick={onClose}
                            className="w-full bg-blue-600 cursor-pointer text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
                        >
                            Done
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0  bg-black/40 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl max-w-md w-full shadow-xl">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <h2 className="text-2xl font-bold text-gray-900">Mark Trip as Completed</h2>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg cursor-pointer">
                        <X size={20} className="text-gray-600" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h3 className="font-semibold text-gray-900 mb-2">Trip Summary</h3>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Animal:</span>
                                <span className="font-semibold">Max (Golden Retriever)</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">From:</span>
                                <span className="font-semibold">Metro Animal Haven</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">To:</span>
                                <span className="font-semibold">New York Animal Clinic</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Distance:</span>
                                <span className="font-semibold">3.2 miles</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <p className="text-sm text-yellow-800">
                            ⚠️ Please confirm that the animal has been safely delivered to the destination.
                        </p>
                    </div>

                    <div className="space-y-3">
                        <label className="flex items-center space-x-3 cursor-pointer">
                            <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                            <span className="text-sm text-gray-700">Animal safely delivered</span>
                        </label>
                        <label className="flex items-center space-x-3 cursor-pointer">
                            <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                            <span className="text-sm text-gray-700">All paperwork completed</span>
                        </label>
                        <label className="flex items-center space-x-3 cursor-pointer">
                            <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                            <span className="text-sm text-gray-700">Confirm animal health status</span>
                        </label>
                    </div>
                </div>

                {/* Footer */}
                <div className="border-t border-gray-200 p-6 bg-gray-50 flex gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 px-4 py-3 bg-gray-200 text-gray-900 cursor-pointer rounded-lg hover:bg-gray-300 font-semibold transition"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => setCompleted(true)}
                        className="flex-1 px-4 py-3 bg-green-600 cursor-pointer text-white whitespace-nowrap rounded-lg hover:bg-green-700 font-semibold transition flex items-center justify-center gap-2"
                    >
                        <Check size={18} /> Mark Completed
                    </button>
                </div>
            </div>
        </div>
    );
};


// --- Main TripDetails Component (DEFAULT Export) ---
const TripDetails: React.FC = () => {
    const [showTracking, setShowTracking] = useState(false);
    const [showCompleted, setShowCompleted] = useState(false);

    return (
        <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 min-h-screen">
            
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-3 sm:space-y-0 gap-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <h1 className="text-xl font-semibold text-gray-900">Trip Details</h1>
                    <span className="text-base text-gray-500 font-medium">TR-001 • Max (Golden Retriever)</span>
                </div>
                
                <div className="flex flex-wrap items-center gap-2">
                    {/* Status Badges */}
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 border border-yellow-200">
                        In Transit
                    </span>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 border border-red-200">
                        High
                    </span>
                    
                    {/* Action Buttons */}
                    <button
                        onClick={() => setShowTracking(true)}
                        className="text-blue-600 font-semibold border cursor-pointer border-blue-600 rounded-lg px-3 py-1.5 text-sm hover:bg-blue-50 transition flex items-center gap-1 whitespace-nowrap"
                    >
                        <Eye size={16} /> Track trip
                    </button>
                    <button
                        onClick={() => setShowCompleted(true)}
                        className="bg-green-600 text-white cursor-pointer font-semibold rounded-lg px-3 cursor-pointer py-1.5 text-sm hover:bg-green-700 transition flex items-center gap-1 whitespace-nowrap"
                    >
                        <Check size={16} /> Mark as Completed
                    </button>
                </div>
            </div>

            {/* Trip Progress Section */}
            <div className="bg-white shadow-md rounded-xl p-5 mb-6 border border-gray-100">
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3 text-blue-600">
                        <Briefcase className="w-5 h-5" />
                        <h2 className="text-base font-semibold">Trip Progress</h2>
                    </div>
                    <span className="text-base font-medium text-gray-700">65% Complete</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full mb-2">
                    <div 
                        className="h-2 bg-blue-600 rounded-full" 
                        style={{ width: '65%' }}
                    ></div>
                </div>
                <div className="flex justify-between text-xs mt-2 text-gray-600">
                    <span>8.2 miles remaining</span>
                    <span>ETA: 11:30 AM</span>
                </div>
            </div>
            
            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-6">
                    
                    {/* Animal Information Card */}
                    <Card icon={Heart} title="Animal Information">
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-5 gap-y-6">
                            <DataField label="Animal Name" value="Max" />
                            <DataField label="Species" value="Dog" />
                            <DataField label="Breed" value="Golden Retriever" />
                            <DataField label="Age" value="3 Years" />
                            <DataField label="Weight" value="65 lbs" />
                            <DataField label="Sex" value="Male" />
                            <DataField label="Special Needs" value="N/A" />
                        </div>
                        
                        <div className="mt-6 pt-6 border-t border-gray-100">
                            <h4 className="text-sm font-medium text-gray-500 mb-1">Medical Notes</h4>
                            <p className="text-base text-gray-900">
                                Up to date on vaccinations. Requires heart medication twice daily.
                            </p>
                        </div>
                    </Card>
                    
                    {/* Transport Notes Card */}
                    <Card icon={Truck} title="Transport Notes">
                        <p className="text-base text-gray-900 mb-3">
                            Animal is calm and friendly. Requires water break every 2 hours. Climate-controlled transport recommended.
                        </p>
                        <blockquote className="bg-blue-50 border-l-4 border-blue-400 p-3 text-sm text-gray-700 rounded-sm">
                            <span className="font-semibold text-blue-600">Handler notes:</span> Max prefers gentle handling and responds well to treats.
                        </blockquote>
                    </Card>
                    
                </div>
                
                {/* Right Column */}
                <div className="lg:col-span-1 space-y-6">
                    
                    {/* Shelter Contact Information Card */}
                    <Card icon={MessageSquare} title="Shelter Contact Information">
                        <div className="space-y-4">
                            <DataField label="Shelter Name" value="Metro Animal Haven" />
                            <DataField label="Contact Person Name" value="Sarah Watson" />
                            <DataField label="Email" value="sarah.j@pawtransit.com" />
                            <DataField label="Phone Number" value="+1 245 678 123" />
                            <DataField label="Address" value="1450 Oak Street, Sunnyvale, CA 94086" />
                            
                            <button className="w-full bg-blue-600 cursor-pointer text-white font-semibold rounded-lg px-4 py-3 hover:bg-blue-700 mt-4 flex items-center justify-center transition gap-2">
                                <MessageSquare className="w-5 h-5" /> Message Shelter
                            </button>
                        </div>
                    </Card>

                    {/* Animal Health Overview Card */}
                    <Card icon={Heart} title="Animal Health Overview">
                        <div className="grid grid-cols-2 gap-x-5 gap-y-6">
                            <DataField 
                                label="Health Status" 
                                value={
                                    <span className="text-green-600 font-semibold flex items-center gap-1">
                                        <Check className="w-4 h-4" /> Approved
                                    </span>
                                } 
                            />
                            <DataField label="Certified Date" value="December 1st, 2023" />
                            <DataField label="Vet's Name" value="Dr. John Doe" />
                            <DataField label="Vet's Address" value="New York Animal Clinic" />
                        </div>
                        
                        <div className="mt-6 pt-6 border-t border-gray-100">
                            <h4 className="text-sm font-medium text-gray-500 mb-1">Special Notes</h4>
                            <p className="text-base text-gray-900">
                                Animal must stay in crate for entire transport
                            </p>
                        </div>
                    </Card>
                    
                </div>
                
            </div>

            {/* Modals are rendered conditionally */}
            {showTracking && <LiveTripTracking onClose={() => setShowTracking(false)} />}
            {showCompleted && <MarkAsCompletedModal onClose={() => setShowCompleted(false)} />}
        </div>
    );
};

export default TripDetails;