import { Component, ChangeDetectionStrategy } from '@angular/core';
import { FooterItem } from 'src/app/models/footerItem.model';

@Component({
    selector: 'pw-footer',
    templateUrl: './footer.component.html',
    styleUrls: ['./footer.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class FooterComponent {
  footerItems: FooterItem[] = [
    {
      title: "LinkedIn",
      link: "https://www.linkedin.com/in/drew-post",
      imagePath: "linkedin"
    },
    {
      title: "Github",
      link: "https://github.com/drew-post",
      imagePath: "github"
    }
  ];

}
