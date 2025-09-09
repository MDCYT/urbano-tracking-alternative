import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

// Fix for default markers in Leaflet
delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown })._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

interface MovementMapProps {
  latitude: number;
  longitude: number;
  movementDetail: string;
  agencia: string;
  hora: string;
}

export const MovementMap: React.FC<MovementMapProps> = ({ 
  latitude, 
  longitude, 
  movementDetail, 
  agencia, 
  hora 
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);

  useEffect(() => {
    if (mapRef.current && !mapInstance.current) {
      // Initialize map
      mapInstance.current = L.map(mapRef.current).setView([latitude, longitude], 16);

      // Add tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
      }).addTo(mapInstance.current);

      // Create custom icon for movement
      const movementIcon = L.divIcon({
        html: `<div style="background-color: #3b82f6; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
        className: 'custom-movement-marker',
        iconSize: [20, 20],
        iconAnchor: [10, 10]
      });

      // Add marker
      L.marker([latitude, longitude], { icon: movementIcon })
        .addTo(mapInstance.current)
        .bindPopup(`
          <div style="min-width: 200px;">
            <b>${movementDetail}</b><br>
            <strong>Agencia:</strong> ${agencia}<br>
            <strong>Hora:</strong> ${hora}<br>
            <strong>Coordenadas:</strong> ${latitude.toFixed(6)}, ${longitude.toFixed(6)}
          </div>
        `)
        .openPopup();
    }

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, [latitude, longitude, movementDetail, agencia, hora]);

  return (
    <div 
      ref={mapRef} 
      className="w-full h-48 rounded-lg border border-gray-200 shadow-sm"
      style={{ minHeight: '192px' }}
    />
  );
};