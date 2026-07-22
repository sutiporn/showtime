import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from './component/dashboard/dashboard';
import { Report } from './component/report/report';
import { authGuard } from './core/guards/auth-guard';
import { TimeComponent } from './component/time/time';

const routes: Routes = [
  { path: '', redirectTo: 'Dashboard', pathMatch: 'full' },

  {
    path: 'Dashboard', component: Dashboard
  },
  {
     path: 'Times',
    component: TimeComponent,
    canActivate: [authGuard]
  },
  {
    path: 'Reports', component: Report
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
