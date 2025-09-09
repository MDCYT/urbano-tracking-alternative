import React, { useState } from 'react';
import { TrackingResponse } from './types/tracking';
import { trackPackages } from './services/trackingService';
import { SearchForm } from './components/SearchForm';
import { PackageCard } from './components/PackageCard';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';

function App() {
  const [trackingData, setTrackingData] = useState<TrackingResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (trackingIds: string) => {
    setIsLoading(true);
    setError(null);
    setTrackingData(null);

    try {
      const data = await trackPackages(trackingIds);

      if (data.success) {
        const validPackages = data.data.filter((pkg) => pkg.error_sql !== -1);
        setTrackingData({ ...data, data: validPackages });
      } else {
        setError(data.message || 'No se pudo obtener la información del paquete');
      }
    } catch (err) {
      console.error('Error tracking packages:', err);
      setError('Error de conexión. Por favor, intenta nuevamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-8">
        <SearchForm onSearch={handleSearch} isLoading={isLoading} />
        
        {isLoading && <LoadingSpinner />}
        
        {error && <ErrorMessage error={error} />}
        
        {trackingData && trackingData.data && (
          <div className="space-y-8">
            {trackingData.data.length === 0 ? (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
                <p className="text-yellow-800">No se encontraron paquetes con los códigos proporcionados.</p>
              </div>
            ) : (
              trackingData.data.map((packageData, index) => (
                <PackageCard key={`${packageData.guia_texto}-${index}`} packageData={packageData} />
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;