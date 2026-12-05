import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'pw-project-label',
    templateUrl: './project-label.component.html',
    styleUrls: ['./project-label.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ProjectLabelComponent implements OnInit {
  @Input() tags?: String[] = [];

  constructor() { }

  ngOnInit(): void {
  }

}
