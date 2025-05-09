import { Routes } from '@angular/router';
import { MainComponent } from './pages/main/main.component';

export const routes: Routes = [
    { path: '', redirectTo: 'dashboard/Home', pathMatch: 'full' },

    {
        path: 'dashboard', component: MainComponent, children: [
            { path: 'Home', loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent) },
            { path: 'tagging-page', loadComponent: () => import('./pages/tagging-change/tagging-change.component').then(m => m.TaggingChangeComponent) },
            { path: 'user-mapping', loadComponent: () => import('./pages/user-mapping/user-mapping.component').then(m => m.UserMappingComponent) },
            { path: 'all-tagging-list', loadComponent: () => import('./pages/all-tagging-list/all-tagging-list.component').then(m => m.AllTaggingListComponent) },
            { path: 'view-tagging-data', loadComponent: () => import('./pages/tagging-view-page/tagging-view-page.component').then(m => m.TaggingViewPageComponent) }
        ]
    },

    {path:'**' , redirectTo: 'dashboard/Home'}
];
