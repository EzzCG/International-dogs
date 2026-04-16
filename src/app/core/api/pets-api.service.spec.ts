import { TestBed } from '@angular/core/testing';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { describe, beforeEach, expect, it } from 'vitest';
import { PetsApiService } from './pets-api.service';
import { PETS_API_BASE_URL } from './api.constants';

describe('PetsApiService', () => {
  let service: PetsApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PetsApiService, provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(PetsApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('should fetch pets without query params', () => {
    service.getPets().subscribe();

    const req = httpMock.expectOne(PETS_API_BASE_URL);
    expect(req.request.method).toBe('GET');

    req.flush([]);
  });

  it('should fetch pets with query params', () => {
    service
      .getPets({
        sort: 'name',
        order: 'asc',
        page: 1,
        limit: 10,
        filters: { kind: 'dog', name: 'jade' },
      })
      .subscribe();

    const req = httpMock.expectOne(
      (request) =>
        request.url === PETS_API_BASE_URL &&
        request.params.get('_sort') === 'name' &&
        request.params.get('_order') === 'asc' &&
        request.params.get('_page') === '1' &&
        request.params.get('_limit') === '10' &&
        request.params.get('kind') === 'dog' &&
        request.params.get('name') === 'jade',
    );

    expect(req.request.method).toBe('GET');

    req.flush([]);
  });

  it('should fetch pet by id', () => {
    service.getPetById(5).subscribe();

    const req = httpMock.expectOne(`${PETS_API_BASE_URL}/5`);
    expect(req.request.method).toBe('GET');

    req.flush({ id: 5 });
  });
});
