import React from 'react';
import { Movement } from '../types/tracking';
import { Clock, MapPin, Camera, Navigation } from 'lucide-react';
import { PhotoGallery } from './PhotoGallery';
import { MovementMap } from './MovementMap';

interface MovementTimelineProps {
  movements: Movement[];
}

export const MovementTimeline: React.FC<MovementTimelineProps> = ({ movements }) => {
  const getMovementIcon = (chk: string) => {
    switch (chk) {
      case 'EN':
        return '✅';
      case 'CV':
        return '🚪';
      case 'ER':
        return '🚛';
      case 'AR':
        return '📦';
      case 'DD':
        return '🚚';
      case 'AO':
        return '📥';
      case 'PU':
        return '📋';
      default:
        return '📍';
    }
  };

  const getMovementColor = (chk: string) => {
    switch (chk) {
      case 'EN':
        return 'bg-green-500';
      case 'CV':
        return 'bg-yellow-500';
      case 'ER':
        return 'bg-blue-500';
      case 'AR':
        return 'bg-purple-500';
      case 'DD':
        return 'bg-indigo-500';
      case 'AO':
        return 'bg-teal-500';
      case 'PU':
        return 'bg-gray-500';
      default:
        return 'bg-gray-400';
    }
  };

  return (
    <div className="space-y-4">
      {movements.map((movement, index) => (
        <div key={index} className="relative">
          {/* Timeline line */}
          {index < movements.length - 1 && (
            <div className="absolute left-6 top-12 w-0.5 h-8 bg-gray-200"></div>
          )}
          
          <div className="flex items-start space-x-4">
            {/* Icon */}
            <div className={`w-12 h-12 rounded-full ${getMovementColor(movement.chk)} flex items-center justify-center text-white text-lg font-bold flex-shrink-0`}>
              {getMovementIcon(movement.chk)}
            </div>
            
            {/* Content */}
            <div className="flex-1 bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-gray-800">{movement.detalle}</h4>
                <div className="flex items-center text-sm text-gray-500">
                  <Clock className="w-4 h-4 mr-1" />
                  {movement.hora}
                </div>
              </div>
              
              {movement.agencia && (
                <div className="flex items-center text-sm text-gray-600 mb-2">
                  <MapPin className="w-4 h-4 mr-2" />
                  Agencia: {movement.agencia}
                </div>
              )}
              
              {movement.anotaciones && (
                <p className="text-sm text-gray-600 mb-2">{movement.anotaciones}</p>
              )}
              
              {movement.sub_estado && (
                <div className="bg-yellow-100 text-yellow-800 text-sm px-2 py-1 rounded mb-2 inline-block">
                  {movement.sub_estado}
                </div>
              )}
              
              {movement.comentario && (
                <p className="text-sm text-gray-500 italic">{movement.comentario}</p>
              )}
              
              {/* GPS Location Map */}
              {movement.gps_px !== "0" && movement.gps_py !== "0" && (
                <div className="mt-3">
                  <div className="flex items-center mb-2">
                    <Navigation className="w-4 h-4 mr-2 text-green-600" />
                    <span className="text-sm font-medium text-gray-700">Ubicación GPS del movimiento</span>
                  </div>
                  <MovementMap 
                    latitude={parseFloat(movement.gps_px)} 
                    longitude={parseFloat(movement.gps_py)}
                    movementDetail={movement.detalle}
                    agencia={movement.agencia}
                    hora={movement.hora}
                  />
                </div>
              )}
              
              {/* Movement Photos */}
              {movement.fotos_mov && movement.fotos_mov.length > 0 && (
                <div className="mt-3">
                  <div className="flex items-center mb-2">
                    <Camera className="w-4 h-4 mr-2 text-blue-600" />
                    <span className="text-sm font-medium text-gray-700">Fotos del movimiento</span>
                  </div>
                  <PhotoGallery photos={movement.fotos_mov} />
                </div>
              )}
              
              <div className="text-xs text-gray-400 mt-2">
                {new Date(movement.auditoria).toLocaleString('es-ES')}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};