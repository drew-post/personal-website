import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'pw-nav-button-header',
    templateUrl: './nav-button-header.component.html',
    styleUrls: ['./nav-button-header.component.scss'],
    imports: [RouterLink],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true
})
export class NavButtonHeaderComponent {
  readonly previousRoute = input<string>('');
  readonly nextRoute = input<string>('');

}
