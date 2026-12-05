import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ProjectDetailsItem } from 'src/app/models/project-details-item.model';
import { NavButtonHeaderComponent } from '../common/nav-button-header/nav-button-header/nav-button-header.component';
import { ProjectLabelComponent } from '../common/project-label/project-label.component';
import { CarouselComponent, SlideComponent } from 'ngx-bootstrap/carousel';
import { PROJECTS } from 'src/app/consts/projects.const';
import { ProjectItem } from 'src/app/models/project-item.model';

@Component({
  selector: 'pw-personal-website',
  templateUrl: './personal-website.component.html',
  styleUrls: ['./personal-website.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    NavButtonHeaderComponent,
    ProjectLabelComponent,
    CarouselComponent,
    SlideComponent,
  ],
})
export class PersonalWebsiteComponent {
  protected readonly projectDetails: ProjectDetailsItem | undefined = PROJECTS.find((project) => project.route === 'personal-website')?.details;
}
