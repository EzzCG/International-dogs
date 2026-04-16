import { Pet } from '../../../core/models/pet.model';
import { PetHealth } from '../models/pet-health.model';

type PetHealthCalculator = (pet: Pet) => PetHealth;

const defaultHealthCalculator: PetHealthCalculator = (pet) => {
  const score = pet.weight / (pet.height * pet.length);

  if (score < 2 || score > 5) {
    return 'unhealthy';
  }

  if (score >= 2 && score < 3) {
    return 'very-healthy';
  }

  return 'healthy';
};

const catHealthCalculator: PetHealthCalculator = (pet) => {
  if (pet.number_of_lives === 1) {
    return 'unhealthy';
  }

  return defaultHealthCalculator(pet);
};

const calculators: Record<string, PetHealthCalculator> = {
  cat: catHealthCalculator,
};

export function getPetHealth(pet: Pet): PetHealth {
  const calculator = calculators[pet.kind] ?? defaultHealthCalculator;
  return calculator(pet);
}
