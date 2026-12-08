import { Routes } from '@angular/router';
import { Vitrine } from './vitrine/vitrine';
import { Checkout } from './checkout/checkout';
import { ProdutoDetalhe } from './produto-detalhe/produto-detalhe';


export const routes: Routes = [
    { path: '', component: Vitrine, title: 'Loja do Café;' },
    { path: 'checkout', component: Checkout, title: 'Finalizar compra' },
    { path: 'produto/:id', component: ProdutoDetalhe, title: 'Detalhes do produto' },
    { path: '**', redirectTo: '' }
];
