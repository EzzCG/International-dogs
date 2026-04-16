import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PetsSortingComponent } from './pets-sorting.component';

describe('PetsSortingComponent', () => {
  let component: PetsSortingComponent;
  let fixture: ComponentFixture<PetsSortingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PetsSortingComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PetsSortingComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
