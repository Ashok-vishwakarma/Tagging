import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '**',
    renderMode: RenderMode.Prerender
  },

  { path: 'dashboard/tagging-page', renderMode: RenderMode.Server },
  { path: 'dashboard/user-mapping', renderMode: RenderMode.Server },
  { path: 'dashboard/all-tagging-list', renderMode: RenderMode.Server },
  { path: 'dashboard/view-tagging-data', renderMode: RenderMode.Server },
  { path: 'dashboard/Home', renderMode: RenderMode.Server },

];
