import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { CartItem } from '../../types';
import { Router } from '@angular/router';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  items$!: Observable<CartItem[]>;
  total$!: Observable<number>;

  constructor(private store: Store<any>, private router: Router) {}

  ngOnInit() {
    this.items$ = this.store.select(state => state.cart.items);
    this.total$ = this.store.select(state => state.cart.total);
  }

  finalize() {
    this.store.dispatch({ type: '[Cart] Clear' });
    alert('Compra finalizada! Obrigada :)');
    this.router.navigate(['/catalog']);
  }
}
