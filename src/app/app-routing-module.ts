import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from './component/dashboard/dashboard';
import { TimeComponent } from './component/time/time';
import { Report } from './component/report/report';

const routes: Routes = [
  { path: '', redirectTo: 'Dashboard', pathMatch: 'full' },

  {
    path: 'Dashboard', component: Dashboard
  },
  {
    path: 'Times', component: TimeComponent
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
