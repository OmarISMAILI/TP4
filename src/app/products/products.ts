import { Component, OnInit } from '@angular/core';
@Component({
  selector: 'app-products',
  standalone: true,
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {
  products: any;
  ngOnInit(): void {
    // Les données seront initialisées ici
  }
}
