import { SortField, SortOrder } from '../../../core/models/pets-query-params.model';

export const PET_SORT_FIELDS: SortField[] = ['name', 'kind', 'weight', 'height', 'length'];
export const PET_SORT_ORDERS: SortOrder[] = ['asc', 'desc'];

export const PET_OF_DAY_STORAGE_KEY = 'pet-of-the-day';
