import { ApplicationConfig, provideBrowserGlobalErrorListeners, DEFAULT_CURRENCY_CODE, LOCALE_ID } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import LocalePt from '@angular/common/locales/pt';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { ConsoleLogger, Logger, SilencioLogger } from './core/log';
import { CONFIG_PADRAO, LOJA_CONFIG } from './core/config';

registerLocaleData(LocalePt);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    { provide: DEFAULT_CURRENCY_CODE, useValue: 'BRL' },
    { provide: LOCALE_ID, useValue: 'pt-BR' },
    { provide: Logger, useClass: SilencioLogger },

    { provide: LOJA_CONFIG, useValue: {...CONFIG_PADRAO, freteGratisAcima: 100 } },
  ]
};
