import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthappService } from './authapp.service'; // Importa il servizio di autenticazione

@Injectable({
  providedIn: 'root' // Indica che questo servizio sarà iniettato a livello radice
})
export class RouteGuardServiceService { // CanActivate non è più un interfaccia da implementare

  constructor(private BasicAuth: AuthappService, private route: Router) { } // Inietta il servizio di autenticazione nel costruttore

  // Metodo richiesto dall'interfaccia CanActivate per determinare se l'utente può accedere alla rotta
  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree | Observable<boolean | UrlTree> {

    if (!this.BasicAuth.isLogged()) {
      this.route.navigate(['login']);
      return false;
    } else {
      return true;
    }
  }
}