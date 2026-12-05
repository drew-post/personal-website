import { NgModule } from '@angular/core';

import { ProjectsRoutingModule } from './project-routing.module';
import { ProjectsComponent } from './projects.component';

@NgModule({
    imports: [
    ProjectsRoutingModule,
    ProjectsComponent
],
})

export class ProjectsModule { }