import { Routes } from '@angular/router';

const loadHome = () => import('./pages/home/home').then((m) => m.Home);
const loadQuickstart = () => import('./pages/quickstart/quickstart').then((m) => m.Quickstart);
const loadAgents = () => import('./pages/agents/agents').then((m) => m.Agents);
const loadCompare = () => import('./pages/compare/compare').then((m) => m.Compare);

export const routes: Routes = [
  {
    path: '',
    loadComponent: loadHome,
    data: { lang: 'en', page: 'home' },
    pathMatch: 'full',
  },
  { path: 'quickstart', loadComponent: loadQuickstart, data: { lang: 'en', page: 'quickstart' } },
  { path: 'agents', loadComponent: loadAgents, data: { lang: 'en', page: 'agents' } },
  { path: 'compare', loadComponent: loadCompare, data: { lang: 'en', page: 'compare' } },
  {
    path: 'es/quickstart',
    loadComponent: loadQuickstart,
    data: { lang: 'es', page: 'quickstart' },
  },
  { path: 'es/agents', loadComponent: loadAgents, data: { lang: 'es', page: 'agents' } },
  { path: 'es/compare', loadComponent: loadCompare, data: { lang: 'es', page: 'compare' } },
  {
    path: 'es',
    loadComponent: loadHome,
    data: { lang: 'es', page: 'home' },
    pathMatch: 'full',
  },
  // English lives at the root; keep /en working for any legacy links.
  { path: 'en', redirectTo: '', pathMatch: 'full' },
  { path: '**', redirectTo: '' },
];
