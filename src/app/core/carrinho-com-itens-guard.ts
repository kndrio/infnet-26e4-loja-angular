import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Carrinho } from './carrinho';


export const carrinhoComItensGuard: CanActivateFn = (route, state) => {
  const carrinho = inject(Carrinho);
  const router = inject(Router);

  return carrinho.quantidade() > 0 ? true : router.createUrlTree(['/']);
};
