import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-page-state',
  standalone: true,
  templateUrl: './page-state.component.html',
  styleUrl: './page-state.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageStateComponent {
  readonly loading = input(false);
  readonly error = input<string | null>(null);
  readonly loadingText = input('Loading...');
  readonly errorTitle = input('Something went wrong.');
}
