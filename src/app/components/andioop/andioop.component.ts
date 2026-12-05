import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ProjectDetailsItem } from 'src/app/models/projectDetailsItem.model';

@Component({
    selector: 'pw-and-i-oop',
    templateUrl: './andioop.component.html',
    styleUrls: ['./andioop.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AndIOopComponent {
  protected readonly projectDetails: ProjectDetailsItem = {
    title: 'andIOop Discord Bot',
    techDescription: ['Discord.js', 'Javascript', 'Node.js'],
    imageArray: [
      'assets/images/andioop-info.jpg',
      'assets/images/andioop-help.jpg','assets/images/andioop-avatar.gif',
      'assets/images/andioop-cat-fact.gif',
      'assets/images/andioop-random-dog.gif',
      'assets/images/andioop-vine.gif'
    ],
    link: 'https://github.com/drew-post/andioop'
  };
}
