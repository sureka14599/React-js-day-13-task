import { useEffect, useState } from "react";

export default function useGeolocation(options = {}) {
  const [position, setPosition] = useState({
    latitude: null,
    longitude: null,
  });
  const [geoError, setGeoError] = useState(null);

  useEffect(() => {
    if (!("geolocation" in navigator)) {
      setGeoError("Geolocation is not supported by this browser.");
      return;
    }

    const success = (pos) => {
      setPosition({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
      });
      setGeoError(null);
    };

    const error = (err) => {
      setGeoError(err.message);
    };

    const watcherId = navigator.geolocation.watchPosition(
      success,
      error,
      options
    );

    return () => navigator.geolocation.clearWatch(watcherId);
  }, [options]);

  return { ...position, geoError };
}
