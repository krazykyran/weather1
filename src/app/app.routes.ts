import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Reports } from './pages/reports/reports';
import { Alerts } from './pages/alerts/alerts';
import { About } from './pages/about/about';
import { Settings } from './pages/settings/settings';

export const routes: Routes = [
  { path: '', component: Home, title: 'Home' },
  { path: 'reports', component: Reports, title: 'Reports' },
  { path: 'alerts', component: Alerts, title: 'Alerts' },
  { path: 'about', component: About, title: 'About' },
  { path: 'settings', component: Settings, title: 'Settings' },
  { path: '**', redirectTo: '' },
];
