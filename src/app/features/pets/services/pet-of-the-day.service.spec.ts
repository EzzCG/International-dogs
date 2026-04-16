import { describe, beforeEach, afterEach, expect, it, vi } from 'vitest';
import { PetOfTheDayService } from './pet-of-the-day.service';
import { Pet } from '../../../core/models/pet.model';
import { PET_OF_DAY_STORAGE_KEY } from '../constants/pets.constants';

describe('PetOfTheDayService', () => {
  let service: PetOfTheDayService;
  const pets: Pet[] = [
    {
      id: 1,
      name: 'Jade',
      kind: 'dog',
      weight: 2000,
      height: 20,
      length: 30,
      photo_url: '',
      description: '',
    },
    {
      id: 2,
      name: 'Stinky',
      kind: 'cat',
      weight: 3000,
      height: 25,
      length: 35,
      photo_url: '',
      description: '',
      number_of_lives: 5,
    },
  ];

  const storage = new Map<string, string>();

  beforeEach(() => {
    service = new PetOfTheDayService();
    storage.clear();
    vi.stubGlobal('localStorage', {
      getItem: vi.fn((key: string) => storage.get(key) ?? null),
      setItem: vi.fn((key: string, value: string) => {
        storage.set(key, value);
      }),
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('should return null when pets list is empty', () => {
    expect(service.getPetOfTheDay([])).toBeNull();
  });

  it('should persist and return the same pet for the same day, Should makeone call to localStorage', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.1);

    const first = service.getPetOfTheDay(pets);
    const second = service.getPetOfTheDay(pets);

    expect(first).not.toBeNull();
    expect(second).not.toBeNull();
    expect(first?.id).toBe(1);
    expect(second?.id).toBe(1);
    expect(first?.id).toBe(second?.id);

    expect(localStorage.setItem).toHaveBeenCalledTimes(1);

    expect(JSON.parse(storage.get(PET_OF_DAY_STORAGE_KEY)!)).toEqual({
      day: new Date().toISOString().split('T')[0],
      petId: 1,
    });
  });
});
