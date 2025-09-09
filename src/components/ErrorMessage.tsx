import React from 'react';
import { AlertCircle } from 'lucide-react';

interface ErrorMessageProps {
  error: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ error }) => {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
      <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-red-800 mb-2">Error en la consulta</h3>
      <p className="text-red-600">{error}</p>
      <p className="text-sm text-red-500 mt-2">
        Verifica que los códigos de seguimiento sean correctos e intenta nuevamente.
      </p>
    </div>
  );
};