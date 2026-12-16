import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product';
import { CurrencyPipe } from '@angular/common';
@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  products: any;
  constructor(private productService: ProductService) {}
  ngOnInit(): void {
    this.getProducts();
  }
  getProducts() {
    this.products = this.productService.getAllProducts();
  }
  handleDelete(p: any) {
    let conf = confirm('Êtes-vous sûr de vouloir supprimer le produit ' + p.name + '  ?');
    if (conf) {
      this.productService.deleteProduct(p);
      this.getProducts(); // Actualisation de l'affichage
    }
  }
}
