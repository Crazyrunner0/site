export type ComplexityLevel = 'low' | 'medium' | 'high';
export type MaterialType = 'steel' | 'aluminum' | 'titanium';

interface CalculatorConfig {
  basePrice: number;
  complexityMultiplier: Record<ComplexityLevel, number>;
  materialMultiplier: Record<MaterialType, number>;
  volumeDiscount: (volume: number) => number;
  deliveryDaysBase: number;
  deliveryCostPerKm: number;
}

export const CALCULATOR_CONFIG: CalculatorConfig = {
  basePrice: 500,
  complexityMultiplier: {
    low: 1,
    medium: 1.5,
    high: 2.5,
  },
  materialMultiplier: {
    steel: 1,
    aluminum: 1.2,
    titanium: 3,
  },
  volumeDiscount: (volume: number) => {
    if (volume >= 1000) return 0.3;
    if (volume >= 500) return 0.2;
    if (volume >= 100) return 0.1;
    return 0;
  },
  deliveryDaysBase: 5,
  deliveryCostPerKm: 2,
};

export interface CostCalculation {
  volume: number;
  complexity: ComplexityLevel;
  material: MaterialType;
  unitPrice: number;
  totalPrice: number;
  discount: number;
  finalPrice: number;
}

export interface DeliveryCalculation {
  distance: number;
  baseDays: number;
  expeditedMultiplier: number;
  deliveryDays: number;
  shippingCost: number;
}

export function calculateCost(
  volume: number,
  complexity: ComplexityLevel,
  material: MaterialType,
  config: CalculatorConfig = CALCULATOR_CONFIG
): CostCalculation {
  const unitPrice = config.basePrice * config.complexityMultiplier[complexity] * config.materialMultiplier[material];
  const totalPrice = unitPrice * volume;
  const discount = totalPrice * config.volumeDiscount(volume);
  const finalPrice = totalPrice - discount;

  return {
    volume,
    complexity,
    material,
    unitPrice,
    totalPrice,
    discount,
    finalPrice,
  };
}

export function calculateDelivery(
  distance: number = 1000,
  expedited: boolean = false,
  config: CalculatorConfig = CALCULATOR_CONFIG
): DeliveryCalculation {
  const baseDays = config.deliveryDaysBase;
  const expeditedMultiplier = expedited ? 0.5 : 1;
  const deliveryDays = Math.ceil(baseDays * expeditedMultiplier + Math.ceil(distance / 500));
  const shippingCost = distance * config.deliveryCostPerKm;

  return {
    distance,
    baseDays,
    expeditedMultiplier,
    deliveryDays,
    shippingCost,
  };
}
