'use client';

import { useState } from 'react';
import { useT } from '@/app/lib/use-t';
import { calculateDelivery } from '@/app/lib/calculator';

export function DeliveryCalculator() {
  const t = useT();
  
  const [distance, setDistance] = useState(1000);
  const [expedited, setExpedited] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof calculateDelivery> | null>(null);

  const handleCalculate = () => {
    const calc = calculateDelivery(distance, expedited);
    setResult(calc);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
      <h3 className="text-xl font-bold text-gray-900">Рассчитать доставку</h3>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Distance: {distance} km
        </label>
        <input
          type="range"
          min="100"
          max="5000"
          step="100"
          value={distance}
          onChange={(e) => setDistance(Number(e.target.value))}
          className="w-full"
        />
        <p className="text-xs text-gray-500 mt-1">100 - 5000 km</p>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="expedited"
          checked={expedited}
          onChange={(e) => setExpedited(e.target.checked)}
          className="rounded"
        />
        <label htmlFor="expedited" className="text-sm font-medium text-gray-700">
          Expedited (50% faster)
        </label>
      </div>

      <button
        onClick={handleCalculate}
        className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
      >
        {t('calc.delivery')}
      </button>

      {result && (
        <div className="bg-gray-50 rounded-lg p-4 space-y-2 border border-gray-200">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Distance:</span>
            <span className="font-medium">{result.distance} km</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Shipping Cost:</span>
            <span className="font-medium">${result.shippingCost.toFixed(2)}</span>
          </div>
          <div className="border-t pt-2 flex justify-between text-lg font-bold">
            <span>Delivery Time:</span>
            <span className="text-blue-600">{result.deliveryDays} {t('calc.days')}</span>
          </div>
          {expedited && (
            <p className="text-xs text-green-600 mt-2">✓ Expedited shipping selected</p>
          )}
        </div>
      )}
    </div>
  );
}
