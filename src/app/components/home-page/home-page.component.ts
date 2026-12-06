import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'pw-home-page',
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive],
})
export class HomePageComponent {
  protected readonly backgroundImages1: string[] = [
    'homepage-1.png',
    'homepage-2.png',
    'homepage-3.png',
    'homepage-4.png',
    'homepage-5.png',
    'homepage-6.png',
  ];
  protected readonly backgroundImages2: string[] = [
    'homepage-7.png',
    'homepage-8.png',
    'homepage-9.png',
    'homepage-10.png',
    'homepage-11.png',
    'homepage-12.png',
  ];
}
