import React, { useState } from 'react';
import { Photo } from '../types/tracking';
import { X, ZoomIn, Calendar, MapPin } from 'lucide-react';

interface PhotoGalleryProps {
  photos: Photo[];
}

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({ photos }) => {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  if (!photos || photos.length === 0) {
    return null;
  }

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {photos.map((photo, index) => (
          <div key={photo.img_id} className="relative group">
            <img
              src={photo.img_path}
              alt={`Foto ${index + 1}`}
              className="w-full h-32 object-cover rounded-lg cursor-pointer transition-transform group-hover:scale-105"
              onClick={() => setSelectedPhoto(photo)}
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all rounded-lg flex items-center justify-center">
              <ZoomIn className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="absolute bottom-2 left-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
              {new Date(photo.img_fecha_hora).toLocaleDateString('es-ES')}
            </div>
          </div>
        ))}
      </div>

      {/* Modal for enlarged photo */}
      {selectedPhoto && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors z-10"
            >
              <X className="w-8 h-8" />
            </button>
            <img
              src={selectedPhoto.img_path}
              alt="Foto ampliada"
              className="max-w-full max-h-full object-contain rounded-lg cursor-zoom-out"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="absolute bottom-4 left-4 bg-black bg-opacity-80 text-white px-4 py-3 rounded-lg max-w-sm">
              <div className="flex items-center mb-2">
                <Calendar className="w-4 h-4 mr-2" />
                <p className="text-sm">Tomada el {new Date(selectedPhoto.img_fecha_hora).toLocaleString('es-ES')}</p>
              </div>
              {selectedPhoto.img_px !== "0" && selectedPhoto.img_py !== "0" && (
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  <p className="text-xs text-gray-300">
                    Coordenadas: {selectedPhoto.img_px}, {selectedPhoto.img_py}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};