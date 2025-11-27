import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-admin-products-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-products-list.component.html',
  styleUrls: ['./admin-products-list.component.css']
})
export class AdminProductsListComponent implements OnInit {
  products: any[] = [];
  loading = true;
  error = '';

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.loading = true;
    this.productService.getAll().subscribe({
      next: (res: any) => { this.products = res; this.loading = false; },
      error: () => { this.error = 'Erro ao carregar produtos'; this.loading = false; }
    });
  }

  edit(id: string) { this.router.navigate(['/admin/edit', id]); }

  delete(id: string) {
    if (!confirm('Tem certeza que deseja excluir este produto?')) return;
    this.productService.delete(id).subscribe({ next: () => this.load(), error: () => alert('Erro ao excluir') });
  }

  newProduct() { this.router.navigate(['/admin/new']); }
}
