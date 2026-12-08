import {Routes} from '@angular/router';
import {ProdutoDetalhe} from './produto-detalhe';

export const produtoRoutes: Routes = [ { path: `id:`, component: ProdutoDetalhe, title: "Detalhe do Produto"  } ]