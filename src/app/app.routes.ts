import { Routes } from '@angular/router';
import { ProductsComponent } from './page/products/products.component';

export const routes: Routes = [
    {
        path:'',
        pathMatch:'full',
        redirectTo:'products'
    },
    {
        path:'products',
        component:ProductsComponent,
    }
];
