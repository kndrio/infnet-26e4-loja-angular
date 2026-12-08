import { Routes } from '@angular/router';
import { Vitrine } from './vitrine/vitrine';
import { Checkout } from './checkout/checkout';


export const routes: Routes = [
    { path: '', component: Vitrine, title: 'Loja do Café;' },
    { path: 'checkout', component: Checkout, title: 'Finalizar compra' },
    { path: '**', redirectTo: '' }
];
