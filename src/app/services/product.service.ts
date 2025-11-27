import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private api = 'http://localhost:3000/products';

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<any[]>(this.api);
  }

  get(id: string) {
    return this.http.get<any>(`${this.api}/${id}`);
  }

  create(data: any) {
    return this.http.post<any>(this.api, data);
  }

  update(id: string, data: any) {
    return this.http.put<any>(`${this.api}/${id}`, data);
  }

  delete(id: string) {
    return this.http.delete<any>(`${this.api}/${id}`);
  }
}
