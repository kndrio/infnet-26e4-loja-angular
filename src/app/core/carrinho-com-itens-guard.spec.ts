import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, CanActivateFn, RouterStateSnapshot, UrlTree, provideRouter } from '@angular/router';
import { carrinhoComItensGuard } from './carrinho-com-itens-guard';
import { Carrinho } from './carrinho';
import { ConsoleLogger, Logger } from './log';
import { PRODUTOS } from '../models/produto';
 
describe('carrinhoComItensGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => carrinhoComItensGuard(...guardParameters));
  const rota = {} as ActivatedRouteSnapshot;
  const estado = {} as RouterStateSnapshot;
 
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: Logger, useClass: ConsoleLogger }, provideRouter([])],
    });
  });
 
  it('carrinho vazio: manda para a loja', () => {
    expect(executeGuard(rota, estado)).toBeInstanceOf(UrlTree);
  });
 
  it('carrinho com itens: deixa entrar', () => {
    TestBed.inject(Carrinho).adicionar(PRODUTOS[0]);
    expect(executeGuard(rota, estado)).toBe(true);
  });
});
