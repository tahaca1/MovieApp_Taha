import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeadBarComponent } from '../head-bar/head-bar.component';

@Component({
  selector: 'app-wish-list',
  standalone: true,
  imports: [CommonModule, HeadBarComponent],
  template: `
    <app-head-bar></app-head-bar>
    <div style="background-color: black; color: white; padding: 50px; text-align: center; min-height: 100vh;">
      <h2>Ma Liste de Souhaits</h2>
      <p>Cette fonctionnalité sera implémentée prochainement.</p>
    </div>
  `
})
export class WishListComponent {}
