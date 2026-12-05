import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ProjectItem } from 'src/app/models/project-item.model';
import { RouterLinkActive, RouterLink } from '@angular/router';
import { ProjectLabelComponent } from '../common/project-label/project-label.component';
import { PROJECTS } from 'src/app/consts/projects.const';

@Component({
  selector: 'pw-my-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [RouterLinkActive, RouterLink, ProjectLabelComponent],
})
export class ProjectsComponent {
  protected readonly projects = PROJECTS;
}
