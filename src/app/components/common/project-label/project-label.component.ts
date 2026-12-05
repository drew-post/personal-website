import {
  Component,
  input,
  ChangeDetectionStrategy,
} from '@angular/core';

@Component({
  selector: 'pw-project-label',
  templateUrl: './project-label.component.html',
  styleUrls: ['./project-label.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class ProjectLabelComponent {
  readonly tags = input<string[] | undefined>([]);
}
