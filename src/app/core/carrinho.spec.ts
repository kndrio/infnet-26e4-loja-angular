import { TestBed } from '@angular/core/testing';
import { Carrinho } from './carrinho';
import { ConsoleLogger, Logger } from './log';

describe('Carrinho', () => {
  let service: Carrinho;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: Logger, useClass: ConsoleLogger }],
    });
    service = TestBed.inject(Carrinho);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
