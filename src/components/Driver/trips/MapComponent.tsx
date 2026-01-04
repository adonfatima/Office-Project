/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix for default markers in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

interface Location {
  location: string;
  latitude: number;
  longitude: number;
}

interface TimelineItem {
  latitude: number;
  longitude: number;
  status: string;
}

interface MapComponentProps {
  pickup: Location;
  dropoff: Location;
  timeline?: TimelineItem[];
}

const MapComponent: React.FC<MapComponentProps> = ({
  pickup,
  dropoff,
  timeline = [],
}) => {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize map
    const map = L.map(mapContainerRef.current).setView(
      [pickup.latitude, pickup.longitude],
      12
    );

    // Add tile layer
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    // Custom icons
    // const pickupIcon = L.divIcon({
    //   html: `<div class="flex flex-col items-center">
    //           <div class="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
    //             P
    //           </div>
    //           <div class="text-xs font-semibold mt-1 bg-white px-2 py-1 rounded shadow">Pickup</div>
    //         </div>`,
    //   className: "custom-icon",
    //   iconSize: [40, 50],
    //   iconAnchor: [20, 50],
    // });

    // const dropoffIcon = L.divIcon({
    //   html: `<div class="flex flex-col items-center">
    //           <div class="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
    //             D
    //           </div>
    //           <div class="text-xs font-semibold mt-1 bg-white px-2 py-1 rounded shadow">Dropoff</div>
    //         </div>`,
    //   className: "custom-icon",
    //   iconSize: [40, 50],
    //   iconAnchor: [20, 50],
    // });

    // const timelineIcon = L.divIcon({
    //   html: `<div class="w-6 h-6 bg-yellow-500 rounded-full border-2 border-white shadow"></div>`,
    //   className: "timeline-icon",
    //   iconSize: [24, 24],
    //   iconAnchor: [12, 12],
    // });

    // Add markers
    // const pickupMarker = L.marker([pickup.latitude, pickup.longitude], {
    //   icon: pickupIcon,
    // })
    //   .addTo(map)
    //   .bindPopup(`<strong>Pickup Location</strong><br>${pickup.location}`);

    // const dropoffMarker = L.marker([dropoff.latitude, dropoff.longitude], {
    //   icon: dropoffIcon,
    // })
    //   .addTo(map)
    //   .bindPopup(`<strong>Dropoff Location</strong><br>${dropoff.location}`);

    // Add timeline markers
    // timeline.forEach((point, index) => {
    //   L.marker([point.latitude, point.longitude], {
    //     icon: timelineIcon,
    //   })
    //     .addTo(map)
    //     .bindPopup(
    //       `<strong>Checkpoint ${index + 1}</strong><br>Status: ${point.status}`
    //     );
    // });

    // Create polyline for route
    const routeCoordinates = [
      [pickup.latitude, pickup.longitude] as [number, number],
      ...timeline.map(
        (point) => [point.latitude, point.longitude] as [number, number]
      ),
      [dropoff.latitude, dropoff.longitude] as [number, number],
    ];

    // const polyline = L.polyline(routeCoordinates, {
    //   color: "#3b82f6",
    //   weight: 4,
    //   opacity: 0.7,
    //   dashArray: "10, 10",
    // }).addTo(map);

    // Fit bounds to show all markers
    const bounds = L.latLngBounds(routeCoordinates);
    map.fitBounds(bounds, { padding: [50, 50] });

    mapRef.current = map;

    // Cleanup
    return () => {
      map.remove();
    };
  }, [pickup, dropoff, timeline]);

  return (
    <div className="relative h-full">
      <div ref={mapContainerRef} className="h-full w-full rounded-lg" />

      {/* Map Legend */}
      <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-lg z-[1000]">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
            <span className="text-sm">Pickup Location</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded-full"></div>
            <span className="text-sm">Dropoff Location</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
            <span className="text-sm">Timeline Checkpoints</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-1 bg-blue-500 opacity-70"></div>
            <span className="text-sm">Route Path</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapComponent;
