import { NgModule } from '@angular/core';

import { PersonalWebsiteRoutingModule } from './personal-website-routing.module';
import { PersonalWebsiteComponent } from './personal-website.component';

@NgModule({
    imports: [
    PersonalWebsiteRoutingModule,
    PersonalWebsiteComponent
],
})

export class PersonalWebsiteModule { }