import { Component, ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { ViewChild } from '@angular/core';
import { AuthappService } from '../../../Services/authapp.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {

  constructor(private router: Router, private el: ElementRef, protected BasicAuth: AuthappService) { }

  @ViewChild('headerEnd', { static: true }) headerEnd!: ElementRef;

  // Titoli Navbar
  home: string = "home";
  menu: string = "menu";
  downloadCv: string = "Download my CV";

  // Menu a tendina
  chiSono: string = "chi sono";

  // Path to CV
  cvPath: string = "../../../assets/AntonioSavinoCv.pdf";
  
  scrollToSectionChiSono() {
    // Prima cambia il router link
    this.router.navigate(['/chiSono']);

    // Aggiungi un ritardo di due secondi prima di effettuare lo scroll
    setTimeout(() => {
      // Utilizza l'elemento headerEnd per scorrere fino alla sezione desiderata
      if (this.headerEnd) {
        this.headerEnd.nativeElement.scrollIntoView({ behavior: 'smooth' });
      } else {
        console.log('Errore nello scroll, non è stato trovato headerEnd nel DOM');
      }
    }, 100); // mezzo secondo
  }

  downloadmyCv() {
    const link = document.createElement('a');
    link.href = this.cvPath;  // Sostituisci con il percorso del tuo file CV
    link.download = 'Curriculum_Vitae.pdf';  // Sostituisci con il nome desiderato del file
    link.click();
  }
}
