import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Iproduct } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
private http=inject(HttpClient);

getProducts():Observable <Iproduct[]> {
  return this.http.get<Iproduct[]>('http://localhost:3000/products');
}
}
