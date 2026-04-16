import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PetDetailPage } from './pet-detail-page';
import { provideRouter } from '@angular/router';

describe('PetDetailPage', () => {
  let component: PetDetailPage;
  let fixture: ComponentFixture<PetDetailPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PetDetailPage],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(PetDetailPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
