import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../services/products-service';

@Component({
  selector: 'app-product-details',
  standalone: true, 
  imports: [CommonModule], 
  templateUrl: './product-details.html',
  styleUrls: ['./product-details.css']
})
export class ProductDetails implements OnInit {
  product: any;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private productsService: ProductsService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.productsService.getProductById(id).subscribe({
        next: (data) => {
          console.log('Product details:', data);
          this.product = data;
          this.loading = false;
        },
        error: (err) => {
          console.error('Error fetching product details:', err);
          this.loading = false;
        }
      });
    }
  }
}
