import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { catchError,  of, debounceTime, distinctUntilChanged, map  } from 'rxjs';
import { ProdutoCard } from './produto-card/produto-card';
import { UiModule } from './ui/ui-module';
import { Categoria } from './models/produto';
import { Carrinho } from './core/carrinho';
import { Catalogo } from './core/catalogo';
import { CarrinhoPainel } from './carrinho-painel/carrinho-painel';
import { Checkout } from './checkout/checkout';

@Component({
  imports: [ReactiveFormsModule, ProdutoCard, CarrinhoPainel, Checkout, UiModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  protected readonly carrinho = inject(Carrinho);

  protected readonly titulo = signal('Loja do Café');
  //protected readonly produtos = signal<Produto[]>(PRODUTOS);

  //REQUISIÇÃO VIA RXJS
  private readonly catalogo = inject(Catalogo);
  protected readonly erro = signal(false);

  protected readonly produtos = toSignal(
    this.catalogo.listar().pipe(
      catchError((err) => {
        this.erro.set(true);
        return of([]);
      }),
    ),
    {initialValue: []},
  );

  //FORMULÁRIO REATIVO
  protected readonly busca = new FormControl('', {nonNullable: true});

  protected readonly termo =  toSignal(
    this.busca.valueChanges.pipe(
      debounceTime(300),
      map((texto) => texto.trim().toLowerCase()),
      distinctUntilChanged(),
    ), {initialValue: ''}
  );

  protected readonly categoria = signal<Categoria | 'todas'>('todas');
  protected readonly categorias: (Categoria | 'todas')[] = ['todas', 'cafe', 'acessorios', 'livros'] ;

  //estados a partir dos filhos
  protected readonly emDestaque = signal<string | null>(null);
  protected readonly favoritos = signal<Record<number, boolean>>({});

  protected filtrados = computed(() => {
    const termo = this.termo();

    return this.produtos().filter(
      (p) => (this.categoria()=== 'todas' || p.categoria === this.categoria()) 
      && p.nome.toLowerCase().includes(termo),
    )
  })
  


  protected isfavorito(id: number):boolean {
    return this.favoritos()[id] ?? false;
  }

  protected setFavorito(id: number, valor: boolean):void {
    this.favoritos.update((map)=> ({...map, [id]:valor}));
  }

}