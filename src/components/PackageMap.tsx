import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

// Fix for default markers in Leaflet
delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown })._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

interface PackageMapProps {
  latitude: number;
  longitude: number;
  address: string;
}

export const PackageMap: React.FC<PackageMapProps> = ({ latitude, longitude, address }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);

  useEffect(() => {
    if (mapRef.current && !mapInstance.current) {
      // Initialize map centered at the package coordinates
      mapInstance.current = L.map(mapRef.current).setView([latitude, longitude], 16);

      // Add OpenStreetMap tiles
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
      }).addTo(mapInstance.current);

      // Add marker with address popup
      L.marker([latitude, longitude])
        .addTo(mapInstance.current)
        .bindPopup(address)
        .openPopup();
    }
    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, [latitude, longitude, address]);

  return (
    <div 
      ref={mapRef} 
      className="w-full h-64 rounded-lg border border-gray-200"
      style={{ minHeight: '256px' }}
    />
  );
};