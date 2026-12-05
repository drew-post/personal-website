import { ProjectDetailsItem } from "./project-details-item.model";

export interface ProjectItem {
    title: string,
    route: string,
    imagePath: string,
    tags?: string[],
    details: ProjectDetailsItem
}
