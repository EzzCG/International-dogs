import { TestBed } from '@angular/core/testing';
import { of, Subject, throwError } from 'rxjs';
import { describe, beforeEach, expect, it, vi } from 'vitest';
import { PetsApiService } from '../../../core/api/pets-api.service';
import { PetOfTheDayService } from './pet-of-the-day.service';
import { PetsListStateService } from './pets-list-state.service';

describe('PetsListStateService', () => {
  let service: PetsListStateService;

  let petsApiServiceMock: {
    getPets: ReturnType<typeof vi.fn>;
  };

  let petOfTheDayServiceMock: {
    getPetOfTheDay: ReturnType<typeof vi.fn>;
  };

  const pets = [
    {
      id: 1,
      name: 'Jade',
      kind: 'dog',
      weight: 2741,
      height: 20,
      length: 35,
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

  beforeEach(() => {
    petsApiServiceMock = {
      getPets: vi.fn(),
    };

    petOfTheDayServiceMock = {
      getPetOfTheDay: vi.fn(),
    };

    TestBed.configureTestingModule({
      providers: [
        PetsListStateService,
        { provide: PetsApiService, useValue: petsApiServiceMock },
        { provide: PetOfTheDayService, useValue: petOfTheDayServiceMock },
      ],
    });

    service = TestBed.inject(PetsListStateService);
  });

  it('should load pets successfully', () => {
    petsApiServiceMock.getPets.mockReturnValue(of(pets));

    service.loadPets();

    expect(service.loading()).toBe(false);
    expect(service.error()).toBeNull();
    expect(service.pets()).toEqual(pets);
  });

  it('should set error when loading pets fails', () => {
    petsApiServiceMock.getPets.mockReturnValue(throwError(() => new Error('API error')));

    service.loadPets();

    expect(service.loading()).toBe(false);
    expect(service.pets()).toEqual([]);
    expect(service.error()).toBe('Failed to load pets.');
  });

  it('should set loading to true while pets are being loaded', () => {
    const subject = new Subject<typeof pets>();
    petsApiServiceMock.getPets.mockReturnValue(subject.asObservable());

    service.loadPets();

    expect(service.loading()).toBe(true);
    expect(service.error()).toBeNull();

    subject.next(pets);
    subject.complete();

    expect(service.loading()).toBe(false);
    expect(service.pets()).toEqual(pets);
  });

  it('should update selected sort and order from query', () => {
    petsApiServiceMock.getPets.mockReturnValue(of([]));

    service.loadPets({ sort: 'weight', order: 'desc' });

    expect(service.selectedSort()).toBe('weight');
    expect(service.selectedOrder()).toBe('desc');
  });

  it('should show pet of the day from current pets', () => {
    petsApiServiceMock.getPets.mockReturnValue(of(pets));
    petOfTheDayServiceMock.getPetOfTheDay.mockReturnValue(pets[0]);

    service.loadPets();
    service.showPetOfTheDay();

    expect(petOfTheDayServiceMock.getPetOfTheDay).toHaveBeenCalledWith(pets);
    expect(service.petOfTheDay()).toEqual(pets[0]);
  });

  it('should not recalculate pet of the day if already set', () => {
    petsApiServiceMock.getPets.mockReturnValue(of(pets));
    petOfTheDayServiceMock.getPetOfTheDay.mockReturnValue(pets[0]);

    service.loadPets();
    service.showPetOfTheDay();
    service.showPetOfTheDay();

    expect(petOfTheDayServiceMock.getPetOfTheDay).toHaveBeenCalledTimes(1);
    expect(service.petOfTheDay()).toEqual(pets[0]);
  });
});
