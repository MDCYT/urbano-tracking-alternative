import { TrackingResponse } from '../types/tracking';

const API_URL = 'https://api.urbanoenvios.pe/api/v1/trackingGlobal';

export const trackPackages = async (trackingIds: string): Promise<TrackingResponse> => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      guia_barra: trackingIds,
      flag_seller: 0
    })
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data = await response.json();
  return data;
};