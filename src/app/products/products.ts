import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../services/products-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [CommonModule, HttpClientModule,RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {
  products: any[] = [];
  loading = true;

  constructor(private ProductsService: ProductsService) {}

  ngOnInit(): void {
    this.ProductsService.getProducts().subscribe({
      next: _data => {
        this.products = _data;
        this.loading = false;
      },
      error: err => {
        console.error('Error fetching products', err);
        this.loading = false;
      }
    });
  }
}