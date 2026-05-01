import { useEffect, useRef, useState } from "react";
import { MapPin, Loader2 } from "lucide-react";

/**
 * Google Maps interactive component using JavaScript API
 * Implements Place Details logic exactly as requested.
 */
export default function MapEmbed({ address, location }) {
  const mapRef = useRef(null);
  const [mapError, setMapError] = useState(false);
  const [loading, setLoading] = useState(true);
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  
  // Use property address or fallback to the specific developer demo area
  const searchQuery = address || location || "Pune, India";

  useEffect(() => {
    if (!apiKey || apiKey === "INSERT_YOUR_API_KEY") {
      setMapError(true);
      setLoading(false);
      return;
    }

    // Function to load the Google Maps script dynamically
    function loadGoogleMapsScript(callback) {
      if (window.google && window.google.maps) {
        callback();
        return;
      }

      const existingScript = document.getElementById("google-maps-script");
      if (existingScript) {
        existingScript.addEventListener("load", callback);
        return;
      }

      const script = document.createElement("script");
      script.id = "google-maps-script";
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places&v=weekly&callback=initMap`;
      script.async = true;
      script.defer = true;
      
      // Standard callback pattern for Google Maps
      window.initMap = () => {
        callback();
        delete window.initMap;
      };

      document.head.appendChild(script);
    }

    loadGoogleMapsScript(() => {
      setLoading(false);
      initMap();
    });

    let map;
    let service;
    let infowindow;

    function initMap() {
      if (!mapRef.current) return;

      try {
        // Initial center (Sydney as in user's original snippet, but we'll move it to Pune)
        const center = { lat: 18.5204, lng: 73.8567 };
        
        map = new google.maps.Map(mapRef.current, {
          center,
          zoom: 15,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: true,
        });

        infowindow = new google.maps.InfoWindow();
        service = new google.maps.places.PlacesService(map);

        // Implementation of the user's specific Place Details lookup logic
        // We first try to find the place based on the property's address
        const findRequest = {
          query: searchQuery,
          fields: ["name", "formatted_address", "place_id", "geometry"],
        };

        service.findPlaceFromQuery(findRequest, (results, status) => {
          if (status === google.maps.places.PlacesServiceStatus.OK && results && results[0]) {
            // Found the specific place, now get full details as requested
            getPlaceDetails(results[0].place_id);
          } else {
            // Fallback to the specific developer placeID from the user's snippet if search fails
            getPlaceDetails("ChIJN1t_tDeuEmsRUsoyG83frY4");
          }
        });
      } catch (err) {
        console.error("Error initializing map:", err);
        setMapError(true);
      }
    }

    function getPlaceDetails(placeId) {
      const detailsRequest = {
        placeId: placeId,
        fields: ["name", "formatted_address", "place_id", "geometry"],
      };

      service.getDetails(detailsRequest, (place, status) => {
        if (
          status === google.maps.places.PlacesServiceStatus.OK &&
          place &&
          place.geometry &&
          place.geometry.location
        ) {
          createMarker(place);
          map.setCenter(place.geometry.location);
        }
      });
    }

    function createMarker(place) {
      const marker = new google.maps.Marker({
        map,
        position: place.geometry.location,
        title: place.name,
      });

      google.maps.event.addListener(marker, "click", () => {
        const content = document.createElement("div");
        content.className = "p-1";
        
        const nameElement = document.createElement("h2");
        nameElement.className = "text-sm font-bold text-gray-900 mb-1";
        nameElement.textContent = place.name;
        content.appendChild(nameElement);

        const placeIdElement = document.createElement("p");
        placeIdElement.className = "text-[10px] text-gray-400 mb-1";
        placeIdElement.textContent = place.place_id;
        content.appendChild(placeIdElement);

        const placeAddressElement = document.createElement("p");
        placeAddressElement.className = "text-xs text-gray-600";
        placeAddressElement.textContent = place.formatted_address;
        content.appendChild(placeAddressElement);
        
        infowindow.setContent(content);
        infowindow.setOptions({ ariaLabel: place.name });
        infowindow.open(map, marker);
      });

      // Auto-open on start to showcase the feature
      setTimeout(() => {
        google.maps.event.trigger(marker, "click");
      }, 800);
    }
  }, [searchQuery, apiKey]);

  if (mapError || !apiKey || apiKey === "INSERT_YOUR_API_KEY") {
    return (
      <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-dark-700 
                      bg-gray-100 dark:bg-dark-800 p-8 text-center min-h-[300px] flex flex-col justify-center">
        <MapPin className="w-12 h-12 text-primary-400 mx-auto mb-3" />
        <h4 className="text-sm font-semibold text-gray-700 dark:text-dark-200 mb-2">
          {searchQuery}
        </h4>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(searchQuery)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-primary-600 dark:text-primary-400 hover:underline font-medium"
        >
          Open in Google Maps →
        </a>
      </div>
    );
  }

  return (
    <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-dark-700 h-[340px] relative">
      <div ref={mapRef} className="w-full h-full" id="map" />
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-50 dark:bg-dark-900 z-10">
          <Loader2 className="w-8 h-8 text-primary-600 animate-spin" />
        </div>
      )}
    </div>
  );
}


