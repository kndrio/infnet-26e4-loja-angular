import { Service, computed, inject, signal } from '@angular/core';
import { precoFinal, Produto } from '../models/produto';
import { LOJA_CONFIG } from './config';
import { Logger } from './log';

export interface LinhaCarrinho {
    produto: Produto;
    quantidade: number;
    subtotal: number;
}

@Service()
export class Carrinho {
    private readonly config = inject(LOJA_CONFIG);
    private readonly log = inject(Logger);

    private readonly itens = signal<Produto[]>([]);

    readonly quantidade = computed(() => this.itens().length);

    readonly linhas = computed<LinhaCarrinho[]>(() => {
            const porId = new Map<string|number, LinhaCarrinho>();
            for(const p of this.itens()){
                const linha = porId.get(p.id) ?? {produto: p, quantidade: 0, subtotal: 0};
                linha.quantidade++;
                linha.subtotal += precoFinal(p);
                porId.set(p.id, linha);
            }
            return [...porId.values()]
        }
    )


  readonly subtotal = computed(() => this.itens().reduce((soma, p) => soma + precoFinal(p), 0));


  readonly frete = computed(() =>
    this.quantidade() === 0 || this.subtotal() >= this.config.freteGratisAcima ? 0 : this.config.valorFrete,
  );

  readonly faltaParaFreteGratis = computed(() =>
    Math.max(this.config.freteGratisAcima - this.subtotal(), 0),
  );

  readonly total = computed(() => this.subtotal() + this.frete());

  quantidadeDe(id: number): number {
    return this.itens().filter((p) => p.id === id).length;
  }

  adicionar(produto: Produto): boolean {
    if (this.quantidadeDe(produto.id) >= produto.estoque) {
      this.log.aviso(`Sem estoque para mais um "${produto.nome}"`);
      return false;
    }
    this.itens.update((lista) => [...lista, produto]);
    this.log.info(`+1 ${produto.nome} (total: ${this.quantidade()})`);
    return true;
  }

  remover(id: number): void {
    const i = this.itens().findIndex((p) => p.id === id);
    if (i === -1) return;
    this.itens.update((lista) => lista.filter((_, j) => j !== i));
    this.log.info(`-1 item #${id} (total: ${this.quantidade()})`);
  }

  limpar(): void {
    this.itens.set([]);
    this.log.info('Carrinho esvaziado');
  }


}



