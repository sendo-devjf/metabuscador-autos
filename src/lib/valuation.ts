import { Vehicle } from './adapters/types';

/**
 * Calculates used car valuation based on standard market models in Mexico.
 * Base prices are baseline 2020 values for popular models, adjusted to 2026.
 */
export function calculateValuation(
  brand: string,
  model: string,
  year: number,
  mileage: number,
  price: number
) {
  // Base prices for common cars in Mexico (2020 baseline)
  const basePrices: Record<string, Record<string, number>> = {
    ford: {
      mustang: 550000,
      focus: 220000,
      fiesta: 170000,
      lobo: 650000,
      ranger: 350000
    },
    chevrolet: {
      aveo: 160000,
      spark: 140000,
      onix: 210000,
      silverado: 500000,
      tracker: 320000
    },
    nissan: {
      versa: 180000,
      sentra: 240000,
      march: 150000,
      tsuru: 60000,
      frontier: 380000,
      kicks: 300000
    },
    toyota: {
      corolla: 270000,
      yaris: 200000,
      hilux: 400000,
      rav4: 420000,
      tacoma: 600000
    },
    volkswagen: {
      jetta: 250000,
      vento: 180000,
      golf: 290000,
      polo: 190000,
      tiguan: 380000
    },
    honda: {
      civic: 310000,
      city: 220000,
      fit: 190000,
      crv: 400000,
      accord: 330000
    },
    mazda: {
      "3": 270000,
      "2": 210000,
      cx5: 380000,
      cx3: 290000,
      "6": 320000
    },
    kia: {
      rio: 195000,
      forte: 250000,
      sportage: 360000,
      seltos: 310000
    },
    hyundai: {
      accent: 190000,
      elantra: 240000,
      tucson: 350000,
      grand_i10: 150000
    }
  };

  const bNorm = brand.toLowerCase().trim();
  const mNorm = model.toLowerCase().trim();

  // Find base price or determine a sensible fallback based on brand
  let basePrice = 280000; // general fallback
  
  if (basePrices[bNorm]) {
    // Try exact match
    if (basePrices[bNorm][mNorm]) {
      basePrice = basePrices[bNorm][mNorm];
    } else {
      // Try partial match on model
      const modelKeys = Object.keys(basePrices[bNorm]);
      const matchedKey = modelKeys.find(key => mNorm.includes(key) || key.includes(mNorm));
      if (matchedKey) {
        basePrice = basePrices[bNorm][matchedKey];
      } else {
        // Fallback to average brand price
        const values = Object.values(basePrices[bNorm]);
        basePrice = values.reduce((sum, val) => sum + val, 0) / values.length;
      }
    }
  } else {
    // Premium vs Economy fallback tiers
    const premiumBrands = ['bmw', 'mercedes', 'audi', 'porsche', 'lexus', 'infiniti', 'lincoln', 'land rover', 'tesla', 'volvo'];
    const economyBrands = ['suzuki', 'mg', 'jac', 'renault', 'fiat', 'byd', 'chery', 'gwm'];
    
    const isPremium = premiumBrands.some(pb => bNorm.includes(pb));
    const isEconomy = economyBrands.some(eb => bNorm.includes(eb));
    
    if (isPremium) {
      basePrice = 550000;
    } else if (isEconomy) {
      basePrice = 180000;
    }
  }

  // Adjust for year relative to 2020 baseline in the current context of 2026.
  // Standard depreciation is roughly 8% per year.
  const currentYear = 2026;
  const yearDiff = currentYear - year;
  const depreciationRate = 0.08;
  
  // Cap factor to avoid vehicle values appreciating infinitely or dropping to zero.
  const depreciationFactor = Math.max(0.25, Math.min(1.6, 1 - (yearDiff * depreciationRate)));
  
  let referencePrice = basePrice * depreciationFactor;

  // Adjust for mileage (standard expected mileage is 15,000 km per year of age).
  const ageInYears = Math.max(1, currentYear - year);
  const expectedMileage = ageInYears * 15000;
  const mileageRatio = mileage / expectedMileage;
  let mileageAdjustment = 1.0;
  
  if (mileageRatio > 1) {
    // Higher mileage depreciates the vehicle further (up to 15% discount for 2x excess mileage)
    const excessRatio = Math.min(2, mileageRatio - 1);
    mileageAdjustment = 1 - (excessRatio * 0.075);
  } else {
    // Lower mileage adds a premium (up to 10% premium for 0 mileage)
    const savingsRatio = 1 - mileageRatio;
    mileageAdjustment = 1 + (savingsRatio * 0.1);
  }
  
  referencePrice = Math.round(referencePrice * mileageAdjustment);

  // Fallback to keep reference price safe
  if (referencePrice <= 0) {
    referencePrice = Math.round(price * 0.95);
  }

  // Calculate percentage deviation
  const priceDiffPercentage = Math.round(((price - referencePrice) / referencePrice) * 100);

  // Recommendations mapping
  let recommendation: 'excellent' | 'good' | 'market' | 'overpriced' = 'market';
  
  if (priceDiffPercentage <= -15) {
    recommendation = 'excellent';
  } else if (priceDiffPercentage <= -5) {
    recommendation = 'good';
  } else if (priceDiffPercentage > 10) {
    recommendation = 'overpriced';
  } else {
    recommendation = 'market';
  }

  return {
    referencePrice,
    priceDiffPercentage,
    recommendation
  };
}
