import { Injectable } from '@angular/core';
import { Pet } from '../../../core/models/pet.model';
import { PET_OF_DAY_STORAGE_KEY } from '../constants/pets.constants';
import { StoredPetOfDay } from '../models/pet-of-day.model';

@Injectable({
  providedIn: 'root',
})
export class PetOfTheDayService {
  getPetOfTheDay(pets: Pet[]): Pet | null {
    if (pets.length === 0) {
      return null;
    }

    const today = this.getTodayString();
    const stored = this.getStoredValue();

    if (stored && stored.day === today) {
      return pets.find((pet) => pet.id === stored.petId) ?? null;
    }

    const selectedPet = this.selectPetOfTheDay(pets);
    this.save(today, selectedPet.id);

    return selectedPet;
  }

  private getTodayString(): string {
    return new Date().toISOString().split('T')[0];
  }

  private getStoredValue(): StoredPetOfDay | null {
    const value = localStorage.getItem(PET_OF_DAY_STORAGE_KEY);
    return value ? JSON.parse(value) : null;
  }

  private selectPetOfTheDay(pets: Pet[]): Pet {
    const index = Math.floor(Math.random() * pets.length);
    return pets[index];
  }

  private save(day: string, petId: number): void {
    const value: StoredPetOfDay = { day, petId };
    localStorage.setItem(PET_OF_DAY_STORAGE_KEY, JSON.stringify(value));
  }
}
