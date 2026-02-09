import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LandingPageComponent } from './landing-page/landing-page.component';
import { LandingPageCabeceraComponent } from './landing-page/landing-page-cabecera.component';
import { LandingPageLateralIzquierdoComponent } from './landing-page/landing-page-lateral-izquierdo.component';
import { LandingPageCuerpoComponent } from './landing-page/landing-page-cuerpo.component';
import { LandingPageLateralDerechoComponent } from './landing-page/landing-page-lateral-derecho.component';
import { LandingPagePieComponent } from './landing-page/landing-page-pie.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    LandingPageComponent,
    LandingPageCabeceraComponent,
    LandingPageLateralIzquierdoComponent,
    LandingPageCuerpoComponent,
    LandingPageLateralDerechoComponent,
    LandingPagePieComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
