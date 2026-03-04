import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http'; // Rimuovi withFetch da qui

// Components
import { HeaderComponent } from './Components/header/header.component';
import { FooterComponent } from './Components/footer/footer.component';
import { WelcomeComponent } from './Components/welcome/welcome.component';
import { PageNotFoundComponent } from './Components/page-not-found/page-not-found.component';
import { ChiSonoComponent } from './Components/chi-sono/chi-sono.component';
import { AreaRiservataComponent } from './Components/area-riservata/area-riservata.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    WelcomeComponent,
    PageNotFoundComponent,
    ChiSonoComponent,
    AreaRiservataComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule 
  ],
  providers: [
    // Non è necessario fornire HttpClient esplicitamente, Angular lo gestisce per te
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
