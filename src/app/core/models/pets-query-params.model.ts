export type SortField = 'name' | 'kind' | 'weight' | 'height' | 'length';
export type SortOrder = 'asc' | 'desc';

export interface PetsFilters {
  kind?: string;
  name?: string;
}

export interface PetsQueryParams {
  sort?: SortField;
  order?: SortOrder;
  page?: number;
  limit?: number;
  filters?: PetsFilters;
}
