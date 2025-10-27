import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';


import {ReservaComponent } from './reserva/reserva';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  {path: 'reserva', component: ReservaComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
