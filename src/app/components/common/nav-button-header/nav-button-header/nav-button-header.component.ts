import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'pw-nav-button-header',
    templateUrl: './nav-button-header.component.html',
    styleUrls: ['./nav-button-header.component.scss'],
    imports: [RouterLink],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true
})
export class NavButtonHeaderComponent {
  @Input() previousRoute?: String = '';
  @Input() nextRoute?: String = '';

}
