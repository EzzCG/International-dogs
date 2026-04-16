import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { PetHealth } from '../../models/pet-health.model';

@Component({
  selector: 'app-pet-health-badge',
  standalone: true,
  templateUrl: './pet-health-badge.component.html',
  styleUrl: './pet-health-badge.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PetHealthBadgeComponent {
  @Input({ required: true }) health!: PetHealth;
}
