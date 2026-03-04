import { Component, ElementRef, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ViewChild } from '@angular/core';
import { AuthappService } from '../../../Services/authapp.service';
import { DotnetService } from '../../../Services/dotnet.service';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.css'
})
export class WelcomeComponent implements OnInit {

  constructor(
    private router: Router,
    private el: ElementRef,
    protected BasicAuth: AuthappService,
    private Dotnet: DotnetService) { }

  ngOnInit(): void {
    this.getSaluti();
  }

  @ViewChild('headerEnd', { static: true }) headerEnd!: ElementRef;

  // Img paths:
  path: string = "../../../assets/ab.jpg";
  path2: string = "../../../assets/4.jpg";
  path3: string = "../../../assets/5.jpg";
  path4: string = "../../../assets/angular.png";

  // Buttons value:
  accedi: string = "accedi";
  registrati: string = "registrati";

  // Titolo Principale
  mainTitle: string = "Welcome to my website";

  // Wall Titles
  mainWallTitle: string = "This website"
  secondWallTitle: string = "was built using"

  // Bottoni LogIn
  emptyName: string = "empty name";

  // Guest Name
  guest: string = "";

  //Camion Path Image

  camionList: Array<string>[] = [
    ["../../../assets/giallo.png"],
    ["../../../assets/blu.png"],
    ["../../../assets/rosso.png"],
  ];


  scrollToSectionLogIn() {
    // Prima cambia il router link
    this.router.navigate(['/login']);

    // Aggiungi un ritardo di due secondi prima di effettuare lo scroll
    setTimeout(() => {
      // Utilizza l'elemento headerEnd per scorrere fino alla sezione desiderata
      if (this.headerEnd) {
        this.headerEnd.nativeElement.scrollIntoView({ behavior: 'smooth' });
      } else {
        console.log('Errore nello scroll, non è stato trovato headerEnd nel DOM');
      }
    }, 2000); // mezzo secondo
  }

  scrollToSectionSignIn() {
    // Prima cambia il router link
    this.router.navigate(['/registrazione']);

    // Aggiungi un ritardo di due secondi prima di effettuare lo scroll
    setTimeout(() => {
      // Utilizza l'elemento headerEnd per scorrere fino alla sezione desiderata
      if (this.headerEnd) {
        this.headerEnd.nativeElement.scrollIntoView({ behavior: 'smooth' });
      } else {
        console.log('Errore nello scroll, non è stato trovato headerEnd nel DOM');
      }
    }, 2000); // mezzo secondo
  }

  reloadPage() {
    window.location.reload();
  }

  // HTTP calls 

  // 1.) Dichiarazione della variabile saluti
  saluti: string = "";

  // 2.) Ottiene dalla chiamata dotnet la response della funzione getSaluti
  getSaluti = (): void => {
    this.Dotnet.getSaluti().subscribe(
      // 2.) ottieni come response la  attraverso la funziona handle
      response => this.handleResponse(response));
  }

  // 3.) La funziona handle processa la risposta di tipo oggetto trasformandola in stringa e salva i dati nella variabile saluti
  handleResponse(response: Object) {
    this.saluti = response.toString();
  }
}


