import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-landing',
  standalone: true,
  imports: [CommonModule],
  template: `<div class="container"><h2>Área do Admin</h2><p>Somente administradores podem ver isto.</p></div>`
})
export class AdminLandingComponent {}