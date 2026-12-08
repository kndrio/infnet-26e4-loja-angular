import {Routes} from '@angular/router';
import {ProdutoDetalhe} from './produto-detalhe';

export const PRODUTO_ROUTES: Routes = [ { path: ':id', component: ProdutoDetalhe, title: "Detalhe do Produto"  } ]