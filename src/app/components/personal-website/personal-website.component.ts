import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ProjectDetailsItem } from 'src/app/models/projectDetailsItem.model';

@Component({
    selector: 'pw-personal-website',
    templateUrl: './personal-website.component.html',
    styleUrls: ['./personal-website.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: false
})
export class PersonalWebsiteComponent {

  protected readonly projectDetails: ProjectDetailsItem = {
    title: "My Personal Website",
    techDescription: ['Angular', 'Typescript', 'Github Pages'],
    imageArray: [ 'assets/images/personal-website-tour.gif' ],
    link: 'https://github.com/drew-post/personal-website'
  }
}
