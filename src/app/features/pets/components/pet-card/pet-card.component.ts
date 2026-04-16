import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Pet } from '../../../../core/models/pet.model';
import { RouterLink } from '@angular/router';
import { getPetHealth } from '../../utils/pet-health.util';
import { PetHealthBadgeComponent } from '../pet-health-badge/pet-health-badge.component';

@Component({
  selector: 'app-pet-card',
  imports: [RouterLink, PetHealthBadgeComponent],
  templateUrl: './pet-card.component.html',
  styleUrl: './pet-card.component.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PetCardComponent {
  readonly pet = input.required<Pet>();
  readonly health = computed(() => getPetHealth(this.pet()));
}
