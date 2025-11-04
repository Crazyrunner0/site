'use client';

import { useState } from 'react';
import { useT } from '@/app/lib/use-t';
import { useToast } from '@/app/lib/toast-context';
import { calculateCost, type ComplexityLevel, type MaterialType } from '@/app/lib/calculator';
import { Modal } from './modal';

export function CostCalculator() {
  const t = useT();
  const { showToast } = useToast();
  
  const [volume, setVolume] = useState(100);
  const [complexity, setComplexity] = useState<ComplexityLevel>('medium');
  const [material, setMaterial] = useState<MaterialType>('steel');
  const [result, setResult] = useState<ReturnType<typeof calculateCost> | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCalculate = () => {
    const calc = calculateCost(volume, complexity, material);
    setResult(calc);
  };

  const handlePay = () => {
    if (result) {
      setIsModalOpen(true);
    }
  };

  const handlePaymentComplete = () => {
    showToast(t('comments.success'), 'success');
    setIsModalOpen(false);
  };

  return (
    <>
      <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
        <h3 className="text-xl font-bold text-gray-900">{t('calc.title')}</h3>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('calc.volume')}: {volume}
          </label>
          <input
            type="range"
            min="1"
            max="1000"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-full"
          />
          <p className="text-xs text-gray-500 mt-1">1 - 1000 units</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('calc.complexity')}
          </label>
          <select
            value={complexity}
            onChange={(e) => setComplexity(e.target.value as ComplexityLevel)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="low">{t('calc.complexity.low')}</option>
            <option value="medium">{t('calc.complexity.medium')}</option>
            <option value="high">{t('calc.complexity.high')}</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('calc.material')}
          </label>
          <select
            value={material}
            onChange={(e) => setMaterial(e.target.value as MaterialType)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="steel">{t('calc.material.steel')}</option>
            <option value="aluminum">{t('calc.material.aluminum')}</option>
            <option value="titanium">{t('calc.material.titanium')}</option>
          </select>
        </div>

        <button
          onClick={handleCalculate}
          className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          {t('calc.calculate')}
        </button>

        {result && (
          <div className="bg-gray-50 rounded-lg p-4 space-y-2 border border-gray-200">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">{t('calc.volume')}:</span>
              <span className="font-medium">{result.volume} units</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Unit Price:</span>
              <span className="font-medium">${result.unitPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Total:</span>
              <span className="font-medium">${result.totalPrice.toFixed(2)}</span>
            </div>
            {result.discount > 0 && (
              <div className="flex justify-between text-sm text-green-600">
                <span>Discount:</span>
                <span className="font-medium">-${result.discount.toFixed(2)}</span>
              </div>
            )}
            <div className="border-t pt-2 flex justify-between text-lg font-bold">
              <span>{t('calc.total')}:</span>
              <span className="text-blue-600">${result.finalPrice.toFixed(2)}</span>
            </div>

            <button
              onClick={handlePay}
              className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium mt-4"
            >
              Оплатить
            </button>
          </div>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={t('modal.paymentTitle')}
      >
        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-gray-700">
              <span className="font-semibold">Amount:</span> ${result?.finalPrice.toFixed(2)}
            </p>
          </div>
          <p className="text-sm text-gray-600">
            This is a demo. In production, you would connect to a payment gateway like Stripe or PayPal.
          </p>
          <button
            onClick={handlePaymentComplete}
            className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            Complete Payment (Demo)
          </button>
        </div>
      </Modal>
    </>
  );
}
