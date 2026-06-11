import { Component } from '@angular/core';
import { SimpsonsDexPageComponent } from './features/simpson/simpsons-dex-page/simpsons-dex-page.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SimpsonsDexPageComponent],
  template: `<app-simpsons-dex-page></app-simpsons-dex-page>`
})
export class AppComponent {}