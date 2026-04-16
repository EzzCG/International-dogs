import { ChangeDetectionStrategy, Component, computed, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PetDetailStateService } from '../../services/pet-detail-state.service';
import { PetHealthBadgeComponent } from '../../components/pet-health-badge/pet-health-badge.component';
import { getPetHealth } from '../../utils/pet-health.util';
import { PageStateComponent } from '../../../../shared/components/page-state/page-state.component';

@Component({
  selector: 'app-pet-detail-page',
  imports: [RouterLink, PetHealthBadgeComponent, PageStateComponent],
  templateUrl: './pet-detail-page.html',
  styleUrl: './pet-detail-page.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [PetDetailStateService],
})
export class PetDetailPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly state = inject(PetDetailStateService);

  readonly pet = this.state.pet;
  readonly loading = this.state.loading;
  readonly error = this.state.error;

  readonly health = computed(() => {
    const pet = this.pet();
    return pet ? getPetHealth(pet) : null;
  });

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.state.loadPet(id);
  }
}
