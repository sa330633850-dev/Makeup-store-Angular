import { Routes } from '@angular/router';
import { HomePageComponent } from './components/home-page/home-page.component';
import { ProductsComponent } from './components/products/products.component';
import { LoginComponent } from './components/login/login.component';
import { SignUpComponent } from './components/sign-up/sign-up.component';
import { CartComponent } from './components/shopping-bag/shopping-bag.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { ProductComponent } from './components/product/product.component';
import { ManagerComponent } from './components/manager/manager.component';
import { PaymentComponent } from './components/payment/payment';


export const routes: Routes = [
    { path: '', component: HomePageComponent },
    { path: 'login', component: LoginComponent },
    { path: 'sign-up', component: SignUpComponent },
    { path: 'home', component: HomePageComponent },
    { path: 'products', component: ProductsComponent },
    { path: 'products/:categoryId', component: ProductsComponent }, 
    { path: 'product/:id', component: ProductComponent },
    { path: 'shopping-bag', component: CartComponent },
    { path: 'manager', component: ManagerComponent},
    // { path: 'caytegory/:type', component: SubCategoryComponent },
    { path: '**', component: NotFoundComponent },
    { path: 'payment', component:PaymentComponent}
];
