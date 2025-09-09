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
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-700">Urbano Tracking</h1>
          <a
            href="https://mdcdev.me"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-500 hover:text-blue-700"
          >
            Creado por MDC
          </a>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 flex-grow">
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
      </main>

      <footer className="bg-gray-100 text-center text-xs text-gray-500 py-4">
        <p>
          Este sitio no es oficial de Urbano y no almacena tu información.
        </p>
      </footer>
    </div>
  );
}

export default App;