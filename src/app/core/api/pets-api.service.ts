import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Pet } from '../models/pet.model';
import { PetsQueryParams } from '../models/pets-query-params.model';
import { PETS_API_BASE_URL } from './api.constants';

@Injectable({
  providedIn: 'root',
})
export class PetsApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = PETS_API_BASE_URL;

  getPets(query?: PetsQueryParams): Observable<Pet[]> {
    const params = this.buildPetsParams(query);
    return this.http.get<Pet[]>(this.baseUrl, { params });
  }

  getPetById(id: number): Observable<Pet> {
    return this.http.get<Pet>(`${this.baseUrl}/${id}`);
  }

  private buildPetsParams(query?: PetsQueryParams): HttpParams {
    let params = new HttpParams();

    if (!query) {
      return params;
    }

    if (query.sort) {
      params = params.set('_sort', query.sort);
    }

    if (query.order) {
      params = params.set('_order', query.order);
    }

    if (query.page) {
      params = params.set('_page', query.page);
    }

    if (query.limit) {
      params = params.set('_limit', query.limit);
    }

    if (query.filters?.kind) {
      params = params.set('kind', query.filters.kind);
    }

    if (query.filters?.name) {
      params = params.set('name', query.filters.name);
    }

    return params;
  }
}
