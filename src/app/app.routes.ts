import { Routes } from '@angular/router';
import { Vitrine } from './vitrine/vitrine';
import { carrinhoComItensGuard } from './core/carrinho-com-itens-guard';

export const routes: Routes = [
    { path: '', component: Vitrine, title: 'Loja do Café;' },
    { path: 'checkout', 
        loadComponent: () => import('./checkout/checkout').then((m) => m.Checkout),
        canActivate: [carrinhoComItensGuard],
        title: 'Finalizar compra' },
    { path: 'produto', 
         // loadChildren: carrega um BLOCO de rotas (uma feature inteira) sob demanda.
        loadChildren: () => import('./produto-detalhe/produto.routes').then((m) => m.PRODUTO_ROUTES) },
    { path: '**', redirectTo: '' }
];
