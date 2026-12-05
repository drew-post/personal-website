import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ProjectDetailsItem } from 'src/app/models/project-details-item.model';
import { NavButtonHeaderComponent } from '../common/nav-button-header/nav-button-header/nav-button-header.component';
import { ProjectLabelComponent } from '../common/project-label/project-label.component';
import { CarouselComponent, SlideComponent } from 'ngx-bootstrap/carousel';
import { ProjectItem } from 'src/app/models/project-item.model';
import { PROJECTS } from 'src/app/consts/projects.const';

@Component({
  selector: 'pw-sygnomics-project',
  templateUrl: './sygnomics.component.html',
  styleUrls: ['./sygnomics.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    NavButtonHeaderComponent,
    ProjectLabelComponent,
    CarouselComponent,
    SlideComponent,
  ],
})
export class SygnomicsComponent {
  protected readonly projectDetails: ProjectDetailsItem | undefined = PROJECTS.find((project) => project.route === 'sygnomics')?.details;
}
