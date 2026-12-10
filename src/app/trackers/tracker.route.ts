import { Routes } from "@angular/router";
import { TrackerDetailPage} from "./pages/tracker-detail-page/tracker-detail-page";
import { TrackerEditorPage } from "./pages/tracker-editor-page/tracker-editor-page";
import { TrackerListPage } from "./pages/tracker-list-page/tracker-list-page";

export const trackerRoutes: Routes = [
    {path:'tracker/new', component:TrackerEditorPage},
    {path: 'trackers/:id/edit', component: TrackerEditorPage},
    {path: 'trackers/:id', component: TrackerDetailPage},
    {path: 'trackers', component: TrackerListPage},
]