import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'quickstart', renderMode: RenderMode.Prerender },
  { path: 'agents', renderMode: RenderMode.Prerender },
  { path: 'compare', renderMode: RenderMode.Prerender },
  { path: 'es', renderMode: RenderMode.Prerender },
  { path: 'es/quickstart', renderMode: RenderMode.Prerender },
  { path: 'es/agents', renderMode: RenderMode.Prerender },
  { path: 'es/compare', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Prerender },
];
