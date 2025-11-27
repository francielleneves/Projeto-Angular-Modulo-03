import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-admin-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './admin-product-form.component.html',
  styleUrls: ['./admin-product-form.component.css']
})
export class AdminProductFormComponent implements OnInit {
  form: any;
  preview: string | ArrayBuffer | null = null;
  isEdit = false;
  id: string | null = null;
  loading = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      price: ['', Validators.required],
      stock: [0, Validators.required],
      createdAt: [''],
      imageFile: [null as File | null]
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) { this.isEdit = true; this.id = idParam; this.loadProduct(idParam); }
    else this.form.patchValue({ createdAt: new Date().toISOString() });
  }

  loadProduct(id: string) {
    this.loading = true;
    this.productService.get(id).subscribe({
      next: (p: any) => {
        this.form.patchValue({ title: p.title, description: p.description, price: p.price, stock: p.stock, createdAt: p.createdAt });
        this.preview = p.image;
        this.loading = false;
      },
      error: () => { this.error = 'Erro ao carregar produto'; this.loading = false; }
    });
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.form.patchValue({ imageFile: file });
    const reader = new FileReader();
    reader.onload = () => (this.preview = reader.result);
    reader.readAsDataURL(file);
  }

  submit() {
    if (this.form.invalid) { this.error = 'Preencha os campos obrigatórios'; return; }

    const fd = new FormData();
    fd.append('title', this.form.value.title);
    fd.append('description', this.form.value.description ?? '');
    fd.append('price', String(this.form.value.price));
    fd.append('stock', String(this.form.value.stock ?? 0));
    fd.append('createdAt', this.form.value.createdAt ?? new Date().toISOString());

    const file = this.form.value.imageFile;
    if (file) fd.append('image', file);

    this.loading = true;
    if (this.isEdit && this.id) {
      this.productService.update(this.id, fd).subscribe({
        next: () => this.router.navigate(['/admin']),
        error: () => (this.error = 'Erro ao atualizar produto')
      });
    } else {
      this.productService.create(fd).subscribe({
        next: () => this.router.navigate(['/admin']),
        error: () => (this.error = 'Erro ao criar produto')
      });
    }
  }
}
