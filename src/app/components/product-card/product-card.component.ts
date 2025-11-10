import { Component, input, output } from '@angular/core';
import { Iproduct } from '../../models/product.model';


@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss'
})
export class ProductCardComponent {
 public product=input.required<Iproduct>();
 public cardClick =output<void>();
}
