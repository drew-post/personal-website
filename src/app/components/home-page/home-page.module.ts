import { NgModule } from '@angular/core';

import { HomePageRoutingModule } from './home-page-routing.module';
import { HomePageComponent } from './home-page.component';

@NgModule({
  imports: [HomePageRoutingModule, HomePageComponent],
})
export class HomePageModule {}
