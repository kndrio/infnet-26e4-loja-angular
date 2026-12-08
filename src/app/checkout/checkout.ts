import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Carrinho } from '../core/carrinho';

// VALIDADOR CUSTOMIZADO: uma função que recebe o campo
// e devolve null (válido) ou um objeto com o nome do erro.
function nomeCompleto(campo: AbstractControl): ValidationErrors | null {
  const partes = String(campo.value ?? '').trim().split(/\s+/);
  return partes.length >= 2 ? null : { nomeCompleto: true };
}

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule, CurrencyPipe, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {
  protected readonly carrinho = inject(Carrinho);
  private readonly fb = inject(FormBuilder);

  // FORMULÁRIO REATIVO: o formulário é montado aqui no TypeScript.
  // Cada campo: [valor inicial, [validadores]]
  protected readonly form = this.fb.nonNullable.group({
    nome: ['', [Validators.required, nomeCompleto]],
    email: ['', [Validators.required, Validators.email]],
    cep: ['', [Validators.required, Validators.pattern(/^\d{5}-?\d{3}$/)]],
  });

  protected readonly confirmado = signal<string | null>(null);

  // Mostra o erro só depois que a pessoa mexeu no campo
  protected erro(campo: 'nome' | 'email' | 'cep'): boolean {
    const c = this.form.controls[campo];
    return c.invalid && c.touched;
  }

  protected finalizar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // acende todas as mensagens
      return;
    }
    const { nome } = this.form.getRawValue();
    this.confirmado.set(`Pedido de ${nome} confirmado: ${this.carrinho.quantidade()} item(ns).`);
    this.carrinho.limpar();
    this.form.reset();
  }
}
