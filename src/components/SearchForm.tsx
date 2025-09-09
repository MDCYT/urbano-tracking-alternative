import React, { useState } from 'react';
import { Search, Package } from 'lucide-react';

interface SearchFormProps {
  onSearch: (trackingIds: string) => void;
  isLoading: boolean;
}

export const SearchForm: React.FC<SearchFormProps> = ({ onSearch, isLoading }) => {
  const [trackingIds, setTrackingIds] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingIds.trim()) {
      onSearch(trackingIds.trim());
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
      <div className="flex items-center justify-center mb-6">
        <Package className="text-blue-600 w-8 h-8 mr-3" />
        <h1 className="text-3xl font-bold text-gray-800">Urbano Tracking Alternative</h1>
      </div>
      
      <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
        <div className="relative">
          <input
            type="text"
            value={trackingIds}
            onChange={(e) => setTrackingIds(e.target.value)}
            placeholder="Ingresa uno o varios códigos de seguimiento separados por comas (ej: WYB363944701,WYB361625439)"
            className="w-full px-6 py-4 pr-16 text-lg border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !trackingIds.trim()}
            className="absolute right-2 top-2 bottom-2 px-6 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg transition-colors flex items-center"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>
        
        <p className="text-sm text-gray-600 mt-3 text-center">
          Puedes buscar múltiples paquetes separando los códigos con comas
        </p>
      </form>
    </div>
  );
};