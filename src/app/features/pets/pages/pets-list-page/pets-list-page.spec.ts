import { Component, input, output, signal, WritableSignal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  ParamMap,
  Router,
  provideRouter,
  convertToParamMap,
} from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { describe, beforeEach, expect, it, vi } from 'vitest';

import { Pet } from '../../../../core/models/pet.model';
import {
  PetsQueryParams,
  SortField,
  SortOrder,
} from '../../../../core/models/pets-query-params.model';
import { PetsListPage } from './pets-list-page';
import { PetsListStateService } from '../../services/pets-list-state.service';
import { PetCardComponent } from '../../components/pet-card/pet-card.component';
import { PetsSortingComponent } from '../../components/pets-sorting/pets-sorting.component';
import { PetOfTheDayComponent } from '../../components/pet-of-the-day.component/pet-of-the-day.component';
import { RouterTestingHarness } from '@angular/router/testing';

@Component({
  selector: 'app-pet-card',
  standalone: true,
  template: '<div class="pet-card">{{ pet()?.name }}</div>',
})
class PetCardStubComponent {
  pet = input<Pet | null>(null);
}

@Component({
  selector: 'app-pets-sorting',
  standalone: true,
  template: '',
})
class PetsSortingStubComponent {
  sortFields = input<readonly SortField[]>([]);
  sortOrders = input<readonly SortOrder[]>([]);
  selectedSort = input<SortField>('name');
  selectedOrder = input<SortOrder>('asc');

  sortChange = output<SortField>();
  orderChange = output<SortOrder>();
}

@Component({
  selector: 'app-pet-of-the-day',
  standalone: true,
  template: '<div class="pet-of-the-day">{{ pet()?.name }}</div>',
})
class PetOfTheDayStubComponent {
  pet = input<Pet | null>(null);
}

interface PetsListStateServiceMock {
  pets: WritableSignal<Pet[]>;
  loading: WritableSignal<boolean>;
  error: WritableSignal<string | null>;
  selectedSort: WritableSignal<SortField>;
  selectedOrder: WritableSignal<SortOrder>;
  petOfTheDay: WritableSignal<Pet | null>;
  petOfTheDayVisible: WritableSignal<boolean>;
  loadPets: ReturnType<typeof vi.fn<(query?: PetsQueryParams) => void>>;
  togglePetOfTheDay: ReturnType<typeof vi.fn<() => void>>;
}

describe('PetsListPage', () => {
  let fixture: ComponentFixture<PetsListPage>;
  let component: PetsListPage;

  const pets: Pet[] = [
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

  const queryParamMap$ = new BehaviorSubject<ParamMap>(
    convertToParamMap({ sort: 'name', order: 'asc' }),
  );

  const activatedRouteMock = {
    queryParamMap: queryParamMap$.asObservable(),
  };

  const routerMock = {
    navigate: vi.fn(),
  };

  let stateMock: PetsListStateServiceMock;

  beforeEach(async () => {
    stateMock = {
      pets: signal<Pet[]>([]),
      loading: signal(false),
      error: signal<string | null>(null),
      selectedSort: signal<SortField>('name'),
      selectedOrder: signal<SortOrder>('asc'),
      petOfTheDay: signal<Pet | null>(null),
      petOfTheDayVisible: signal(false),
      loadPets: vi.fn<(query?: PetsQueryParams) => void>(),
      togglePetOfTheDay: vi.fn<() => void>(),
    };

    routerMock.navigate.mockClear();
    queryParamMap$.next(convertToParamMap({ sort: 'name', order: 'asc' }));

    await TestBed.configureTestingModule({
      imports: [PetsListPage],
      providers: [
        { provide: ActivatedRoute, useValue: activatedRouteMock },
        { provide: Router, useValue: routerMock },
      ],
    })
      .overrideComponent(PetsListPage, {
        remove: {
          imports: [PetCardComponent, PetsSortingComponent, PetOfTheDayComponent],
          providers: [PetsListStateService],
        },
        add: {
          imports: [PetCardStubComponent, PetsSortingStubComponent, PetOfTheDayStubComponent],
          providers: [{ provide: PetsListStateService, useValue: stateMock }],
        },
      })
      .compileComponents();

    fixture = TestBed.createComponent(PetsListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should update the real URL query params when sort changes', async () => {
    await TestBed.resetTestingModule();
    await TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'pets', component: PetsListPage }])],
    }).compileComponents();

    const harness = await RouterTestingHarness.create();
    const page = await harness.navigateByUrl('/pets?sort=name&order=asc', PetsListPage);

    page.onSortChange('weight');
    await harness.fixture.whenStable();

    const router = TestBed.inject(Router);
    const tree = router.parseUrl(router.url);

    expect(tree.queryParams).toEqual({
      sort: 'weight',
      order: 'asc',
    });
  });

  it('should load pets on init using query params', () => {
    expect(stateMock.loadPets).toHaveBeenCalledWith({
      sort: 'name',
      order: 'asc',
      page: undefined,
      limit: undefined,
      filters: {
        name: undefined,
        kind: undefined,
      },
    });
  });

  it('should show loading state', () => {
    stateMock.loading.set(true);

    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Loading pets...');
  });

  it('should show error state', () => {
    stateMock.error.set('Failed to load pets.');

    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Failed to load pets.');
  });

  it('should show empty state when there are no pets', () => {
    stateMock.pets.set([]);

    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('No pets found.');
  });

  it('should render pet cards when pets exist', () => {
    stateMock.pets.set(pets);

    fixture.detectChanges();

    const cards = fixture.nativeElement.querySelectorAll('.pet-card');
    expect(cards.length).toBe(2);
    expect(fixture.nativeElement.textContent).toContain('Jade');
    expect(fixture.nativeElement.textContent).toContain('Stinky');
  });

  it('should call togglePetOfTheDay when button is clicked', () => {
    stateMock.pets.set(pets);
    fixture.detectChanges();

    const button: HTMLButtonElement | null = fixture.nativeElement.querySelector('button');
    expect(button).not.toBeNull();

    button!.click();

    expect(stateMock.togglePetOfTheDay).toHaveBeenCalledTimes(1);
  });

  it('should render pet of the day when available and visible', () => {
    stateMock.pets.set(pets);
    stateMock.petOfTheDay.set(pets[0]);
    stateMock.petOfTheDayVisible.set(true);

    fixture.detectChanges();

    const petOfTheDayEl = fixture.nativeElement.querySelector('.pet-of-the-day');
    expect(petOfTheDayEl).not.toBeNull();
    expect(petOfTheDayEl.textContent).toContain('Jade');
  });

  it('should navigate with updated sort when sort changes', () => {
    component.onSortChange('weight');

    expect(routerMock.navigate).toHaveBeenCalledWith([], {
      relativeTo: TestBed.inject(ActivatedRoute),
      queryParams: { sort: 'weight', order: 'asc' },
      queryParamsHandling: 'merge',
    });
  });

  it('should navigate with updated order when order changes', () => {
    component.onOrderChange('desc');

    expect(routerMock.navigate).toHaveBeenCalledWith([], {
      relativeTo: TestBed.inject(ActivatedRoute),
      queryParams: { sort: 'name', order: 'desc' },
      queryParamsHandling: 'merge',
    });
  });
});
