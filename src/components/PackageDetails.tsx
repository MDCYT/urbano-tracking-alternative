import React from 'react';
import { Piece } from '../types/tracking';
import { Package, Ruler, Weight } from 'lucide-react';

interface PackageDetailsProps {
  pieces: Piece[];
}

export const PackageDetails: React.FC<PackageDetailsProps> = ({ pieces }) => {
  if (!pieces || pieces.length === 0) {
    return null;
  }

  return (
    <div className="mb-8">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Detalles del Paquete</h3>
      
      <div className="space-y-4">
        {pieces.map((piece, index) => (
          <div key={piece.pza_numero} className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center mb-3">
              <Package className="w-5 h-5 mr-2 text-blue-600" />
              <h4 className="font-medium text-gray-800">Pieza {piece.numerador}</h4>
              <span className="ml-auto text-sm bg-gray-100 px-2 py-1 rounded">
                {piece.estado_pieza}
              </span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Número de pieza:</p>
                <p className="font-medium">{piece.pza_numero}</p>
              </div>
              
              <div>
                <p className="text-gray-600">Código de barras:</p>
                <p className="font-medium text-xs">{piece.pza_barra}</p>
              </div>
              
              <div>
                <p className="text-gray-600">Descripción:</p>
                <p className="font-medium">{piece.sku_descri}</p>
              </div>
              
              <div className="flex items-center">
                <Weight className="w-4 h-4 mr-2 text-gray-500" />
                <div>
                  <p className="text-gray-600">Peso:</p>
                  <p className="font-medium">{piece.pza_peso} kg (Vol: {piece.pza_pes_blz} kg)</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <Ruler className="w-4 h-4 mr-2 text-gray-500" />
                <div>
                  <p className="text-gray-600">Dimensiones:</p>
                  <p className="font-medium">{piece.medidas} cm</p>
                </div>
              </div>
              
              {piece.fecha_estado_pieza && (
                <div>
                  <p className="text-gray-600">Última actualización:</p>
                  <p className="font-medium">{new Date(piece.fecha_estado_pieza).toLocaleString('es-ES')}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};