import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterModule } from '@angular/router';
import { AuthService, AppUser } from '../../services/auth.service';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  user$: Observable<AppUser | null>;
  cartCount$: Observable<number>;

  constructor(private auth: AuthService, private store: Store<{ cart: any }>) {
    this.user$ = this.auth.user$;
    this.cartCount$ = this.store.select(state => state.cart.items.length);
  }

  logout() {
    this.auth.logout();
  }
}
