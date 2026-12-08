import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Carrinho } from './core/carrinho';
import { CarrinhoPainel } from './carrinho-painel/carrinho-painel';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet, CarrinhoPainel],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  protected readonly carrinho = inject(Carrinho);
  protected readonly titulo = signal('Loja do Café');
 

}