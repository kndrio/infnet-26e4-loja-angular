import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CarrinhoPainel } from './carrinho-painel';
import { ConsoleLogger, Logger } from '../core/log';
 
describe('CarrinhoPainel', () => {
  let component: CarrinhoPainel;
  let fixture: ComponentFixture<CarrinhoPainel>;
 
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarrinhoPainel],
      providers: [{ provide: Logger, useClass: ConsoleLogger }],
    }).compileComponents();
 
    fixture = TestBed.createComponent(CarrinhoPainel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });
 
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
