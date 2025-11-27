import { Routes } from '@angular/router';
import { AdminGuard } from './guards/admin.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'catalog', pathMatch: 'full' },

  {
    path: 'catalog',
    loadComponent: () =>
      import('./pages/product-list/product-list.component')
        .then(m => m.ProductListComponent)
  },

  {
    path: 'product/:id',
    loadComponent: () =>
      import('./pages/product-detail/product-detail.component')
        .then(m => m.ProductDetailComponent)
  },

  {
    path: 'cart',
    loadComponent: () =>
      import('./pages/shopping-cart/shopping-cart.component')
        .then(m => m.ShoppingCartComponent)
  },

  {
    path: 'checkout',
    loadComponent: () =>
      import('./features/checkout/checkout.component')
        .then(m => m.CheckoutComponent)
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login.component/login.component')
        .then(m => m.LoginComponent)
  },

  {
    path: 'register',
    loadComponent: () =>
      import('./pages/register.component/register.component')
        .then(m => m.RegisterComponent)
  },

  {
    path: 'admin',
    canActivate: [AdminGuard],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/admin-products-list/admin-products-list.component')
            .then(m => m.AdminProductsListComponent)
      },
      {
        path: 'new',
        loadComponent: () =>
          import('./pages/admin-product-form/admin-product-form.component')
            .then(m => m.AdminProductFormComponent)
      },
      {
        path: 'edit/:id',
        loadComponent: () =>
          import('./pages/admin-product-form/admin-product-form.component')
            .then(m => m.AdminProductFormComponent)
      }
    ]
  },

  { path: '**', redirectTo: 'catalog' }
];
