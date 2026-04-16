import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Pet } from '../../../../core/models/pet.model';
import { getPetHealth } from '../../utils/pet-health.util';
import { PetHealthBadgeComponent } from '../pet-health-badge/pet-health-badge.component';

@Component({
  selector: 'app-pet-of-the-day',
  standalone: true,
  imports: [PetHealthBadgeComponent],
  templateUrl: './pet-of-the-day.component.html',
  styleUrl: './pet-of-the-day.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PetOfTheDayComponent {
  readonly pet = input.required<Pet>();
  readonly health = computed(() => getPetHealth(this.pet()));
}
