import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { CartItem } from '../../types';
import { clearCart, removeProductFromCart } from '../../store/cart.actions';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-shopping-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './shopping-cart.component.html',
  styleUrls: ['./shopping-cart.component.css']
})
export class ShoppingCartComponent implements OnInit {
  items$!: Observable<CartItem[]>;
  total$!: Observable<number>;

  constructor(private store: Store<any>, private router: Router) {}

  ngOnInit() {
    this.items$ = this.store.select(state => state.cart.items);
    this.total$ = this.store.select(state => state.cart.total);
  }

  remove(productId: number) {
    this.store.dispatch(removeProductFromCart({ productId }));
  }

  clear() {
    this.store.dispatch(clearCart());
  }
}
