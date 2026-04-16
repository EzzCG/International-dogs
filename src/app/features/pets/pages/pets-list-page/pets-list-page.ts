import { ChangeDetectionStrategy, Component, computed, inject, OnInit } from '@angular/core';
import { PetsListStateService } from '../../services/pets-list-state.service';
import { PetCardComponent } from '../../components/pet-card/pet-card.component';
import { PetsSortingComponent } from '../../components/pets-sorting/pets-sorting.component';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import {
  PetsFilters,
  PetsQueryParams,
  SortField,
  SortOrder,
} from '../../../../core/models/pets-query-params.model';
import { PET_SORT_FIELDS, PET_SORT_ORDERS } from '../../constants/pets.constants';
import { PetOfTheDayComponent } from '../../components/pet-of-the-day.component/pet-of-the-day.component';
import { PageStateComponent } from '../../../../shared/components/page-state/page-state.component';

@Component({
  selector: 'app-pets-list-page',
  imports: [PetCardComponent, PetsSortingComponent, PetOfTheDayComponent, PageStateComponent],
  providers: [PetsListStateService],
  templateUrl: './pets-list-page.html',
  styleUrl: './pets-list-page.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PetsListPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly state = inject(PetsListStateService);

  readonly sortFields = PET_SORT_FIELDS;
  readonly sortOrders = PET_SORT_ORDERS;

  readonly pets = this.state.pets;
  readonly loading = this.state.loading;
  readonly error = this.state.error;
  readonly selectedSort = this.state.selectedSort;
  readonly selectedOrder = this.state.selectedOrder;
  readonly petOfTheDay = this.state.petOfTheDay;
  readonly petOfTheDayVisible = this.state.petOfTheDayVisible;

  readonly visiblePetOfTheDay = computed(() => {
    if (!this.petOfTheDayVisible()) {
      return null;
    }
    return this.petOfTheDay();
  });

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      this.state.loadPets(this.buildQueryFromParams(params));
    });
  }

  onSortChange(sort: SortField): void {
    this.updateSorting(sort, this.selectedOrder());
  }

  onOrderChange(order: SortOrder): void {
    this.updateSorting(this.selectedSort(), order);
  }

  private updateSorting(sort: SortField, order: SortOrder): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { sort, order },
      queryParamsHandling: 'merge',
    });
  }

  togglePetOfTheDay(): void {
    this.state.togglePetOfTheDay();
  }
  private buildQueryFromParams(params: ParamMap): PetsQueryParams {
    const sort = (params.get('sort') as SortField) || 'name';
    const order = (params.get('order') as SortOrder) || 'asc';

    const pageValue = params.get('page');
    const limitValue = params.get('limit');
    const name = params.get('name') || undefined;
    const kind = params.get('kind') || undefined;

    const page = pageValue ? Number(pageValue) : undefined;
    const limit = limitValue ? Number(limitValue) : undefined;
    const filters: PetsFilters = { name, kind };

    return {
      sort,
      order,
      page,
      limit,
      filters,
    };
  }
}
