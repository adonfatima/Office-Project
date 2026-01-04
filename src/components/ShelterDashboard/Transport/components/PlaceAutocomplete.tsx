import React, { useRef, useEffect, useState } from "react";
import { useLoadScript, StandaloneSearchBox } from "@react-google-maps/api";

interface PlaceResult {
  description: string;
  lat: number;
  lng: number;
}

interface Props {
  value?: string;
  placeholder?: string;
  onSelect: (place: PlaceResult) => void;
  id?: string;
  disabled?: boolean;
}

const libraries = ["places"] as "places"[];

const PlaceAutocomplete: React.FC<Props> = ({
  value = "",
  placeholder = "Search location...",
  onSelect,
  id,
  disabled,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  // typed as google.maps.places.SearchBox when loaded
  const searchBoxRef = useRef<google.maps.places.SearchBox | null>(null);
  const [internalValue, setInternalValue] = useState(value);

  const apiKey = import.meta.env.VITE_MAP_KEY || "";

  if (!apiKey) {
    console.warn(
      "Google Maps API key not found. Set VITE_MAP_KEY in your environment to enable autocomplete."
    );
  }

  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: apiKey,
    libraries,
  });

  useEffect(() => {
    setInternalValue(value);
  }, [value]);

  useEffect(() => {
    if (!isLoaded && !apiKey) {
      console.warn(
        "Google Maps API key not found. Set VITE_MAP_KEY in your environment to enable autocomplete."
      );
    }
  }, [isLoaded, apiKey]);

  const handlePlacesChanged = () => {
    try {
      const places = searchBoxRef.current?.getPlaces();
      if (!places || places.length === 0) return;
      const place = places[0] as google.maps.places.PlaceResult;
      const description =
        place.formatted_address ||
        place.name ||
        place.vicinity ||
        inputRef.current?.value ||
        "";
      const location = place.geometry?.location;
      const lat = typeof location?.lat === "function" ? location.lat() : 0;
      const lng = typeof location?.lng === "function" ? location.lng() : 0;
      onSelect({ description, lat, lng });
      setInternalValue(description);
    } catch {
      // ignore
    }
  };

  if (loadError) {
    // If script failed to load, fall back to a plain text input and warn
    return (
      <input
        id={id}
        type="text"
        placeholder={placeholder}
        value={internalValue}
        onChange={(e) => setInternalValue(e.target.value)}
        onBlur={() => {
          if (internalValue.trim()) {
            // When API not available, send value without lat/lng
            onSelect({ description: internalValue, lat: 0, lng: 0 });
          }
        }}
        disabled={disabled}
        ref={inputRef}
        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
      />
    );
  }

  if (!isLoaded) {
    return (
      <input
        id={id}
        type="text"
        placeholder={placeholder}
        value={internalValue}
        onChange={(e) => setInternalValue(e.target.value)}
        disabled={disabled}
        ref={inputRef}
        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
      />
    );
  }

  return (
    <StandaloneSearchBox
      onLoad={(ref) => (searchBoxRef.current = ref)}
      onPlacesChanged={handlePlacesChanged}
    >
      <input
        id={id}
        type="text"
        ref={inputRef}
        placeholder={placeholder}
        value={internalValue}
        onChange={(e) => setInternalValue(e.target.value)}
        disabled={disabled}
        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
      />
    </StandaloneSearchBox>
  );
};

export default PlaceAutocomplete;
