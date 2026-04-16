import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { describe, beforeEach, expect, it, vi } from 'vitest';
import { PetsApiService } from '../../../core/api/pets-api.service';
import { PetDetailStateService } from './pet-detail-state.service';

describe('PetDetailStateService', () => {
  let service: PetDetailStateService;
  let petsApiServiceMock: {
    getPetById: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    petsApiServiceMock = {
      getPetById: vi.fn(),
    };

    TestBed.configureTestingModule({
      providers: [PetDetailStateService, { provide: PetsApiService, useValue: petsApiServiceMock }],
    });

    service = TestBed.inject(PetDetailStateService);
  });

  it('should load pet details successfully', () => {
    const pet = {
      id: 1,
      name: 'Jade',
      kind: 'dog',
      weight: 2741,
      height: 20,
      length: 35,
      photo_url: '',
      description: '',
    };

    petsApiServiceMock.getPetById.mockReturnValue(of(pet));

    service.loadPet(1);

    expect(service.loading()).toBe(false);
    expect(service.error()).toBeNull();
    expect(service.pet()).toEqual(pet);
  });

  it('should set error when loading pet details fails', () => {
    petsApiServiceMock.getPetById.mockReturnValue(throwError(() => new Error('API error')));

    service.loadPet(1);

    expect(service.loading()).toBe(false);
    expect(service.pet()).toBeNull();
    expect(service.error()).toBe('Failed to load pet details.');
  });
});
