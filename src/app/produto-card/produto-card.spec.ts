import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PRODUTOS } from '../models/produto';
import { ProdutoCard } from './produto-card';

describe('ProdutoCard', () => {
  let component: ProdutoCard;
  let fixture: ComponentFixture<ProdutoCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProdutoCard],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ProdutoCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('produto', PRODUTOS[0]);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
