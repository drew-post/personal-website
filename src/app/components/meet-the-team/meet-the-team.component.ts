import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ProjectDetailsItem } from 'src/app/models/projectDetailsItem.model';

@Component({
    selector: 'pw-meet-the-team',
    templateUrl: './meet-the-team.component.html',
    styleUrls: ['./meet-the-team.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: false
})
export class MeetTheTeamComponent {
  protected readonly projectDetails: ProjectDetailsItem = {
    title: 'Meet The Team Project',
    techDescription: ['Angular', 'TypeScript'],
    imageArray: [
      'assets/images/meet-the-team-view.gif',
      'assets/images/meet-the-team-search.gif',
      'assets/images/meet-the-team-sort.gif'
    ],
    link: 'https://github.com/drew-post/meet-the-team'
  };
}
