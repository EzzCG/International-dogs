import { Injectable, inject, signal } from '@angular/core';
import { PetsApiService } from '../../../core/api/pets-api.service';
import { Pet } from '../../../core/models/pet.model';

@Injectable()
export class PetDetailStateService {
  private readonly petsApi = inject(PetsApiService);

  private readonly _pet = signal<Pet | null>(null);
  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly pet = this._pet.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  loadPet(id: number): void {
    if (!id || Number.isNaN(id)) {
      this._error.set('Invalid pet id.');
      this._pet.set(null);
      this._loading.set(false);
      return;
    }

    this._loading.set(true);
    this._error.set(null);

    this.petsApi.getPetById(id).subscribe({
      next: (pet) => {
        this._pet.set(pet);
        this._loading.set(false);
      },
      error: () => {
        this._error.set('Failed to load pet details.');
        this._pet.set(null);
        this._loading.set(false);
      },
    });
  }
}
