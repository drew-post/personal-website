import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ProjectDetailsItem } from 'src/app/models/project-details-item.model';
import { NavButtonHeaderComponent } from '../common/nav-button-header/nav-button-header/nav-button-header.component';
import { ProjectLabelComponent } from '../common/project-label/project-label.component';
import { CarouselComponent, SlideComponent } from 'ngx-bootstrap/carousel';
import { PROJECTS } from 'src/app/consts/projects.const';

@Component({
  selector: 'pw-meet-the-team',
  templateUrl: './meet-the-team.component.html',
  styleUrls: ['./meet-the-team.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    NavButtonHeaderComponent,
    ProjectLabelComponent,
    CarouselComponent,
    SlideComponent,
  ],
})
export class MeetTheTeamComponent {
  protected readonly projectDetails: ProjectDetailsItem | undefined = PROJECTS.find((project) => project.route === 'meet-the-team')?.details;
}
