import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { WebinarCardComponent } from './components/webinar-card/webinar-card.component';
import { NotificationComponent } from './components/notification/notification.component';
import { CalenderComponent } from './components/calender/calender.component';


// export const routes: Routes = [
//  { path: 'home', component: HomeComponent },
//   { path: 'webinar', component: HomeComponent },
//   { path: 'calendar', component: HomeComponent },
//   { path: 'notifications', component: HomeComponent },
//   { path: '', redirectTo: '/home', pathMatch: 'full' },
//   { path: '**', redirectTo: '/home' }
// ];


export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'webinar', component: WebinarCardComponent },
  { path: 'calendar', component: CalenderComponent },
  { path: 'notifications', component: NotificationComponent },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: '**', redirectTo: '/home' }
];
