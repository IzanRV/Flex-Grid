import { Component } from '@angular/core';

@Component({
  selector: 'landing-page',
  standalone: true,
  template: '<ng-content></ng-content>',
  styleUrl: './landing-page.component.scss'
})
export class LandingPageComponent {}
