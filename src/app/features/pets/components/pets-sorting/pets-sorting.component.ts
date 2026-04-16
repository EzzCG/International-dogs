import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { SortField, SortOrder } from '../../../../core/models/pets-query-params.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pets-sorting',
  imports: [FormsModule],
  templateUrl: './pets-sorting.component.html',
  styleUrl: './pets-sorting.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PetsSortingComponent {
  @Input({ required: true }) sortFields!: SortField[];
  @Input({ required: true }) sortOrders!: SortOrder[];
  @Input({ required: true }) selectedSort!: SortField;
  @Input({ required: true }) selectedOrder!: SortOrder;

  @Output() sortChange = new EventEmitter<SortField>();
  @Output() orderChange = new EventEmitter<SortOrder>();

  onSortFieldChange(value: string): void {
    this.sortChange.emit(value as SortField);
  }

  onSortOrderChange(value: string): void {
    this.orderChange.emit(value as SortOrder);
  }
}
