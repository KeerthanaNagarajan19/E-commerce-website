import { Component, inject } from '@angular/core';

import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
})
export class ProductListComponent {
  cartService = inject(CartService);
  products: any[] = [
    {
      name: 'Lenovo V15 39.62cms - 12th Gen Intel i3',
      price: 40000,
      id: 1,
      imageurl:
        'https://www.bing.com/th?id=OPAC.FHW7FXuHRzmefQ474C474&o=5&pid=21.1&w=148&h=148&rs=1&qlt=100&dpr=1.3&bw=6&bc=FFFFFF',
    },
    {
      name: 'HP Pavilion x360 35.6 cm (14) 2-in-1 Laptop 14-ek1021TU, Silver',
      price: 45000,
      id: 2,
      imageurl:
        'https://in-media.apjonlinecdn.com/catalog/product/cache/b3b166914d87ce343d4dc5ec5117b502/c/0/c08316492-touch_1.png',
    },
    {
      name: 'HP Intel Core i5 12th Gen 1235U - (16 GB/512 GB SSD/Windows 11 Home) 15s-fq5330TU|15-fd0111TU Thin and Light Laptop  (15.6 inch, Silver, 1.69 Kg, With MS Office)',
      price: 47990,
      id: 3,
      imageurl:
        'https://rukminim2.flixcart.com/image/312/312/xif0q/computer/k/i/f/-original-imah4qscfq3ddvc7.jpeg?q=70',
    },
    {
      name: 'Acer Aspire V3 Core i3 5th Gen - (4 GB/1 TB HDD/Windows 10 Home/2 GB Graphics) V3-574G-',
      price:43121,
      id: 4,
      imageurl:
        'https://th.bing.com/th?id=OPAC.mMP8G1X%2bPtgOKg474C474&w=592&h=550&o=5&dpr=1.3&pid=21.1',
    },
    {
      name: 'Asus EK410KA E-Book Laptop (Intel Celeron N4500/8GB/256 GB SSD/Windows 11',
      price: 21499,
      id: 5,
      imageurl:
        'https://th.bing.com/th?id=OPAC.fK4%2bKoKoIURHxQ474C474&w=592&h=550&o=5&dpr=1.3&pid=21.1',
    },
    {
      name: 'Asus EK410KA E-Book Laptop (Intel Celeron N4500/8GB/256 GB SSD/Windows 11',
      price: 2999,
      id: 9,
      imageurl:
        'https://tse1.mm.bing.net/th/id/OIP.rVvBD3YUpsDETjrQ6ZgVvwHaFk?w=224&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    },

    {
      name: 'Samsung Touch-screen laptop',
      price: 45999,
      id: 6,
      imageurl:
        'https://tse4.mm.bing.net/th/id/OIP.euhbrFB2Jd84R4mq1v5Z3QHaGO?w=215&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    },
    {
      name: 'HP Pavilion Intel Core i5 13th Gen 1340P - (16 GB/512 GB SSD/Windows 11 Home) 15-eg3079TU Thin and Light Laptop  (15.6 Inch, Natural Silver, 1.75 Kg, With MS Office)',
      price: 55000,
      id: 7,
      imageurl:
        'https://tse4.mm.bing.net/th/id/OIP.Y59Ou80IKfp0tUfoRLPJnwHaGS?w=209&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7ng',
    },
    {
      name: 'Dell',
      price: 32500,
      id: 8,
      imageurl:
        'https://tse1.mm.bing.net/th/id/OIP.kdtGOsjQV6JBKzlqs57XwAHaHa?w=187&h=187&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    },
  ];
  addToCart(product: any) {
    this.cartService.addToCart(product);
  }
}
 'https://th.bing.com/th/id/OIP.Sk4w-HX8NRJ-kyzKJgIhPgHaLH?w=204&h=306&c=7&r=0&o=5&dpr=1.3&pid=1.7'



 