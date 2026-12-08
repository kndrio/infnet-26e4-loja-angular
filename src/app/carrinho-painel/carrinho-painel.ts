import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { CurrencyPipe } from '@angular/common';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';
import { Carrinho } from '../core/carrinho';

@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-carrinho-painel',
  styleUrl: './carrinho-painel.css',
  templateUrl: './carrinho-painel.html',
})
export class CarrinhoPainel {
  protected readonly carrinho = inject(Carrinho);
  private readonly router = inject(Router);

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  protected readonly noCheckout = computed(() => this.url().split(/[?#]/)[0] === '/checkout');
}
