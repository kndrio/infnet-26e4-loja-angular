import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { catchError, debounceTime, distinctUntilChanged, map, of } from 'rxjs';
import { ProdutoCard } from '../produto-card/produto-card';
import { UiModule } from '../ui/ui-module';
import { Categoria } from '../models/produto';
import { Carrinho } from '../core/carrinho';
import { Catalogo } from '../core/catalogo';
 
@Component({
  selector: 'app-vitrine',
  imports: [ReactiveFormsModule, ProdutoCard, UiModule],
  templateUrl: './vitrine.html',
  styleUrl: './vitrine.css',
})
// PÁGINA da vitrine: o que antes estava no App veio para cá sem mudanças.
// O App agora é só a "moldura" (cabeçalho, menu e <router-outlet>).
export class Vitrine {
  protected readonly carrinho = inject(Carrinho);
  // HTTP: os produtos agora vêm do servidor (public/api/produtos.json)
  private readonly catalogo = inject(Catalogo);
  protected readonly erro = signal(false);
 
  // toSignal assina o Observable e guarda a última resposta num signal.
  // catchError: se a requisição falhar, marca o erro e segue com lista vazia.
  protected readonly produtos = toSignal(
    this.catalogo.listar().pipe(
      catchError(() => {
        this.erro.set(true);
        return of([]);
      }),
    ),
    { initialValue: [] },
  );
 
  // FORMULÁRIO REATIVO: o campo de busca é um FormControl.
  // valueChanges é um Observable: emite a cada tecla digitada.
  protected readonly busca = new FormControl('', { nonNullable: true });
 
  // RxJS: operadores tratam o fluxo de teclas antes de virar signal
  protected readonly termo = toSignal(
    this.busca.valueChanges.pipe(
      debounceTime(300),                       // espera 300 ms sem digitar
      map((texto) => texto.trim().toLowerCase()), // limpa o texto
      distinctUntilChanged(),                  // ignora se não mudou
    ),
    { initialValue: '' },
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
