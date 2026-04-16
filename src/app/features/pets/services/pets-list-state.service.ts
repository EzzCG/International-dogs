import { Injectable, inject, signal } from '@angular/core';
import { PetsApiService } from '../../../core/api/pets-api.service';
import { Pet } from '../../../core/models/pet.model';
import {
  PetsQueryParams,
  SortField,
  SortOrder,
} from '../../../core/models/pets-query-params.model';
import { PetOfTheDayService } from './pet-of-the-day.service';

@Injectable()
export class PetsListStateService {
  private readonly petsApi = inject(PetsApiService);
  private readonly petOfTheDayService = inject(PetOfTheDayService);

  private readonly _pets = signal<Pet[]>([]);
  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);

  private readonly _selectedSort = signal<SortField>('name');
  private readonly _selectedOrder = signal<SortOrder>('asc');

  private readonly _petOfTheDay = signal<Pet | null>(null);
  private readonly _petOfTheDayVisible = signal(false);

  readonly pets = this._pets.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();
  readonly selectedSort = this._selectedSort.asReadonly();
  readonly selectedOrder = this._selectedOrder.asReadonly();
  readonly petOfTheDay = this._petOfTheDay.asReadonly();
  readonly petOfTheDayVisible = this._petOfTheDayVisible.asReadonly();

  showPetOfTheDay(): void {
    if (this.petOfTheDay()) {
      return;
    }
    console.log('Calling Local Storage for Pet of the Day');
    const pet = this.petOfTheDayService.getPetOfTheDay(this.pets());
    this._petOfTheDay.set(pet);
  }

  togglePetOfTheDay(): void {
    if (!this.petOfTheDay()) {
      this.showPetOfTheDay();
    }

    this._petOfTheDayVisible.update((visible) => !visible);
  }

  loadPets(query?: PetsQueryParams): void {
    this._loading.set(true);
    this._error.set(null);

    if (query?.sort) {
      this._selectedSort.set(query.sort);
    }

    if (query?.order) {
      this._selectedOrder.set(query.order);
    }

    this.petsApi.getPets(query).subscribe({
      next: (pets) => {
        this._pets.set(pets);
        this._loading.set(false);
      },
      error: () => {
        this._error.set('Failed to load pets.');
        this._loading.set(false);
      },
    });
  }
}
