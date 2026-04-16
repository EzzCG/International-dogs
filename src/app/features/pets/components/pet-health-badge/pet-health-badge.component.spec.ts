import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PetHealthBadgeComponent } from './pet-health-badge.component';

describe('PetHealthBadgeComponent', () => {
  let component: PetHealthBadgeComponent;
  let fixture: ComponentFixture<PetHealthBadgeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PetHealthBadgeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PetHealthBadgeComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
