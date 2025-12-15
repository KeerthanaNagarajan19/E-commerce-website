import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private items:any[]=[];
  constructor() { }

  addToCart(product: any)
  {
    this.items.push({...product, Quantity:1});
  }
  getItems()
  {
    return this.items;
  }
  delete(item: any)
  {
    this.items =this.items.filter((i) => i.id != item.id);
  }
  incrementQuantity(id : number)
  {
   let item=this.items.find((i)=>i.id == id);
   if(item)
   {
    item.Quantity++;
   }
  }
  decrementQuantity(id : number)
  {
   let item=this.items.find((i)=>i.id == id);
   if(item)
   {
    item.Quantity--;
   }
  }

  getTotal()
  {
    return this.items.reduce((acc, item)=>{
      return acc+ item.price* item.Quantity;
    },0);
  }

}
