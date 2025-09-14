import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Products } from './products/products';
import { NotFound } from './not-found/not-found';
import { ProductDetails } from './products/product-details/product-details';

export const routes: Routes = [  
    { path: '', component: Home },
    { path: 'home', component: Home },
  { path: 'products', component: Products },
{ path: 'products/:id', component: ProductDetails },


  { path: '**', component: NotFound }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}