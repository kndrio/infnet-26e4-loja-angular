import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, switchMap } from 'rxjs';
import { Catalogo } from '../core/catalogo';
import { Carrinho } from '../core/carrinho';
import { UiModule } from '../ui/ui-module';

@Component({
  selector: 'app-produto-detalhe',
  imports: [CurrencyPipe, RouterLink, UiModule],
  templateUrl: './produto-detalhe.html',
  styleUrl: './produto-detalhe.css',
})
export class ProdutoDetalhe {
  private readonly rota = inject(ActivatedRoute);
  private readonly catalogo = inject(Catalogo);
  protected readonly carrinho = inject(Carrinho);

  // paramMap é um OBSERVABLE: emite de novo sempre que o :id da URL muda.
  // Ao ir do produto 2 para o 3, o Angular reaproveita este componente,
  // então ler o id uma vez só (snapshot) mostraria o produto errado.
  protected readonly id = toSignal(
    this.rota.paramMap.pipe(map((params) => Number(params.get('id')))),
    { initialValue: 0 },
  );

  // switchMap: para cada id novo, busca o produto (e descarta a busca anterior)
  protected readonly produto = toSignal(
    this.rota.paramMap.pipe(
      map((params) => Number(params.get('id'))),
      switchMap((id) => this.catalogo.porId(id)),
    ),
  );
}
