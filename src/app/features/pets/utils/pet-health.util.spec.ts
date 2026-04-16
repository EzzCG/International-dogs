import { describe, expect, it } from 'vitest';
import { getPetHealth } from './pet-health.util';
import { Pet } from '../../../core/models/pet.model';

describe('getPetHealth', () => {
  it('should return unhealthy when score is below 2', () => {
    const pet: Pet = {
      id: 1,
      name: 'Jade',
      kind: 'dog',
      weight: 1000,
      height: 30,
      length: 30,
      photo_url: '',
      description: '',
    };

    expect(getPetHealth(pet)).toBe('unhealthy');
  });

  it('should return very-healthy when score is between 2 and 3', () => {
    const pet: Pet = {
      id: 1,
      name: 'Jade',
      kind: 'dog',
      weight: 2000,
      height: 30,
      length: 30,
      photo_url: '',
      description: '',
    };

    expect(getPetHealth(pet)).toBe('very-healthy');
  });

  it('should return healthy when score is between 3 and 5', () => {
    const pet: Pet = {
      id: 1,
      name: 'Jade',
      kind: 'dog',
      weight: 3500,
      height: 30,
      length: 30,
      photo_url: '',
      description: '',
    };

    expect(getPetHealth(pet)).toBe('healthy');
  });

  it('should return unhealthy for cats with one life', () => {
    const pet: Pet = {
      id: 2,
      name: 'Stinky',
      kind: 'cat',
      weight: 3500,
      height: 30,
      length: 30,
      photo_url: '',
      description: '',
      number_of_lives: 1,
    };

    expect(getPetHealth(pet)).toBe('unhealthy');
  });
});
