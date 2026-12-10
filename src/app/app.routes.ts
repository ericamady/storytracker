import { Routes } from '@angular/router';
import { trackerRoutes } from './trackers/tracker.route';
import{NotFoundPage} from './not-found-page'

export const routes: Routes = [
    {path:'', pathMatch:'full', redirectTo: 'trackers'},
    ...trackerRoutes,
    {path:'**', component: NotFoundPage},
];
