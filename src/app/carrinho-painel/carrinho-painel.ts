import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Carrinho } from '../core/carrinho';

@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-carrinho-painel',
  styleUrl: './carrinho-painel.css',
  templateUrl: './carrinho-painel.html',
})
export class CarrinhoPainel {
  protected readonly carrinho = inject(Carrinho);
}
