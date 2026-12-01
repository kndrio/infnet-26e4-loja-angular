import { Injectable, InjectionToken, inject } from '@angular/core';

export const LOG_PREFIXO = new InjectionToken<string>('LOG_PREFIXO', {
  providedIn: 'root',
  factory: () => 'loja',
});

export abstract class Logger {
  abstract info(mensagem: string): void;
  abstract aviso(mensagem: string): void;
}

@Injectable()
export class ConsoleLogger extends Logger {
  private readonly prefixo = inject(LOG_PREFIXO);

  info(mensagem: string): void {
    console.info(`[${this.prefixo}] ${mensagem}`);
  }
  aviso(mensagem: string): void {
    console.warn(`[${this.prefixo}] ${mensagem}`);
  }
}

@Injectable()
export class SilencioLogger extends Logger {
  info(): void {}
  aviso(): void {}
}
