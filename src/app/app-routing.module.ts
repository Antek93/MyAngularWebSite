import { NgModule } from '@angular/core';
import { RouterModule, Routes, Scroll } from '@angular/router';  // Importa Scroll da @angular/router
import { WelcomeComponent } from './Components/welcome/welcome.component';
import { PageNotFoundComponent } from './Components/page-not-found/page-not-found.component';
import { ChiSonoComponent } from './Components/chi-sono/chi-sono.component';

const routes: Routes = [
  { path: 'home', component: WelcomeComponent },
  { path: 'chiSono', component: ChiSonoComponent },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', component: PageNotFoundComponent },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      scrollPositionRestoration: 'enabled',
    }),
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
