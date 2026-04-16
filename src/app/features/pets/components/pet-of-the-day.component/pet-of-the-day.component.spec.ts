import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PetOfTheDayComponent } from './pet-of-the-day.component';
import { provideRouter } from '@angular/router';

describe('PetOfTheDayComponent', () => {
  let component: PetOfTheDayComponent;
  let fixture: ComponentFixture<PetOfTheDayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PetOfTheDayComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(PetOfTheDayComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('pet', {
      id: 1,
      name: 'Jade',
      kind: 'dog',
      weight: 2741,
      height: 20,
      length: 35,
      photo_url: '',
      description: '',
    });

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
