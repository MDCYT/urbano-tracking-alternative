import React from 'react';
import { PackageData } from '../types/tracking';
import { Package, MapPin, User, Phone, Mail, Calendar, Weight } from 'lucide-react';
import { PackageMap } from './PackageMap';
import { MovementTimeline } from './MovementTimeline';
import { PhotoGallery } from './PhotoGallery';
import { PackageDetails } from './PackageDetails';

interface PackageCardProps {
  packageData: PackageData;
}

export const PackageCard: React.FC<PackageCardProps> = ({ packageData }) => {
  const getStatusColor = (estado: string) => {
    const status = estado.toLowerCase();
    if (status.includes('entregado') || status.includes('entrega')) {
      return 'bg-green-100 text-green-800 border-green-200';
    } else if (status.includes('visitado') || status.includes('intentamos')) {
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    } else if (status.includes('ruta') || status.includes('reparto')) {
      return 'bg-blue-100 text-blue-800 border-blue-200';
    }
    return 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const hasValidCoordinates = () => {
    const lat = parseFloat(packageData.dir_px);
    const lng = parseFloat(packageData.dir_py);
    return !isNaN(lat) && !isNaN(lng) && lat !== 0 && lng !== 0;
  };

  const getPackageContents = () => {
    if (!packageData.id_piezas) return [];
    const parts = packageData.id_piezas.split('<br>').find((p) => p.trim().startsWith('-'));
    if (!parts) return [];
    return parts.replace(/^-/,'').split(',').map((item) => item.trim()).filter(Boolean);
  };

  const urbanPoint = packageData.puntoUrbano && packageData.puntoUrbano.length > 0 ? packageData.puntoUrbano[0] : null;

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center">
            <Package className="w-8 h-8 mr-3" />
            <div>
              <h2 className="text-2xl font-bold">{packageData.guia_texto}</h2>
              <p className="text-blue-100">Código de seguimiento: {packageData.rastreo}</p>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <div className={`px-4 py-2 rounded-full border font-medium ${getStatusColor(packageData.estado)}`}>
              {packageData.estado}
            </div>
            {packageData.desc_shi_estado && (
              <span className="mt-1 text-xs text-blue-100">{packageData.desc_shi_estado}</span>
            )}
          </div>
        </div>
        
        {packageData.sub_estado && (
          <div className="mt-4 bg-white/20 rounded-lg p-3">
            <p className="text-sm">{packageData.sub_estado}</p>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Customer Info */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Información del Destinatario</h3>
            
            <div className="flex items-center text-gray-600">
              <User className="w-5 h-5 mr-3 text-blue-600" />
              <span>{packageData.nombre_cliente}</span>
            </div>
            
            {packageData.telefonos && (
              <div className="flex items-center text-gray-600">
                <Phone className="w-5 h-5 mr-3 text-blue-600" />
                <span>{packageData.telefonos}</span>
              </div>
            )}
            
            {packageData.e_mail && (
              <div className="flex items-center text-gray-600">
                <Mail className="w-5 h-5 mr-3 text-blue-600" />
                <span className="text-sm">{packageData.e_mail}</span>
              </div>
            )}
            
            <div className="flex items-center text-gray-600">
              <MapPin className="w-5 h-5 mr-3 text-blue-600" />
              <span>{packageData.direccion}</span>
            </div>
            
            <div className="flex items-center text-gray-600">
              <Weight className="w-5 h-5 mr-3 text-blue-600" />
              <span>{packageData.peso} kg</span>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Fechas Importantes</h3>
            
            <div className="flex items-center text-gray-600">
              <Calendar className="w-5 h-5 mr-3 text-blue-600" />
              <span>Creado: {packageData.fecha_pu}</span>
            </div>
            
            {packageData.fecha_entrega_pedido && (
              <div className="flex items-center text-gray-600">
                <Calendar className="w-5 h-5 mr-3 text-green-600" />
                <span>Entregado: {packageData.fecha_entrega_pedido}</span>
              </div>
            )}
            
            <div className="text-sm text-gray-500 space-y-1">
              <p>Servicio: {packageData.servicio}</p>
              <p>Remitente: {packageData.remite}</p>
              {packageData.seller && <p>Vendedor: {packageData.seller}</p>}
              {packageData.contrato && <p>Contrato: {packageData.contrato}</p>}
            </div>
          </div>
        </div>

        {/* Delivery Info */}
        {packageData.recibe_pedido && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <h3 className="text-lg font-semibold text-green-800 mb-2">Información de Entrega</h3>
            <p><strong>Recibido por:</strong> {packageData.recibe_pedido}</p>
            {packageData.recibe_documento && <p><strong>Documento:</strong> {packageData.recibe_documento}</p>}
            {packageData.recibe_direccion && <p><strong>Dirección:</strong> {packageData.recibe_direccion}</p>}
            {packageData.fecha_entrega_pedido && <p><strong>Fecha:</strong> {packageData.fecha_entrega_pedido}</p>}
          </div>
        )}

        {/* Package Details */}
        <PackageDetails pieces={packageData.piezas} />

        {/* Package Contents */}
        {getPackageContents().length > 0 && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Contenido del Paquete</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              {getPackageContents().map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Map */}
        {hasValidCoordinates() && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Ubicación</h3>
            <PackageMap
              latitude={parseFloat(packageData.dir_px)}
              longitude={parseFloat(packageData.dir_py)}
              address={packageData.direccion}
            />
          </div>
        )}

        {/* Urban Point */}
        {urbanPoint && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Punto Urbano</h3>
            <p className="text-gray-600 mb-2">
              {urbanPoint.prov_descri} - {urbanPoint.dir_calle}
            </p>
            <PackageMap
              latitude={parseFloat(urbanPoint.x)}
              longitude={parseFloat(urbanPoint.y)}
              address={urbanPoint.dir_calle}
            />
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${urbanPoint.x},${urbanPoint.y}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700"
            >
              Cómo llegar
            </a>
          </div>
        )}

        {/* Photos */}
        {packageData.fotos && packageData.fotos.length > 0 && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Fotos</h3>
            <PhotoGallery photos={packageData.fotos} />
          </div>
        )}

        {/* Timeline */}
        {packageData.movimientos && packageData.movimientos.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Historial de Movimientos</h3>
            <MovementTimeline movements={packageData.movimientos} />
          </div>
        )}
      </div>
    </div>
  );
};