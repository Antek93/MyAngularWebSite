import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthappService {

  constructor() { }

  autentica = (userid: string, password: string): boolean => {
    var retVal = (userid === 'Nicola' && password === '123_Stella') ? true : false;

    // Settiamo così una funzione che va a salvare il nome utente nella session storage
    // Finché la sessione rimane aperta, i dati salvati sulla session storage rimarranno salvati
    if (retVal) {
      sessionStorage.setItem("Utente", userid);
    }
    return retVal;
  }

  // Funzione che restituisce il nome utente corrente se presente nella sessionStorage
  // Se non è presente, restituisce una stringa vuota
  loggedUser = (): string | null => (sessionStorage.getItem("Utente")) ? sessionStorage.getItem("Utente") : "";

  // Funzione che verifica se l'utente è loggato controllando se il nome utente è presente nella sessionStorage
  // Restituisce true se l'utente è loggato, altrimenti restituisce false
  isLogged = (): boolean => {
    if (typeof sessionStorage !== 'undefined') {
      return !!sessionStorage.getItem("Utente");
    }
    return false;
  }
  // Rimuovi utente
  clearUser = (): void => {
    if (typeof sessionStorage !== 'undefined') {

      return sessionStorage.removeItem("Utente");

    }
  }

  // Rimuovi tutte le info di storage
  clearAll = (): void => {
    if (typeof sessionStorage !== 'undefined') {
      return sessionStorage.clear();
    }
  }
}