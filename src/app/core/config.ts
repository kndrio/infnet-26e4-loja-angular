import { InjectionToken } from "@angular/core";

export interface LojaConfig {
    freteGratisAcima: number;
    valorFrete: number;
    registrarNoConsole: boolean;
}

export const CONFIG_PADRAO: LojaConfig = {
    freteGratisAcima: 200,
    valorFrete: 19.90,
    registrarNoConsole: true,
}

export const LOJA_CONFIG = new InjectionToken<LojaConfig>('LOJA_CONFIG', {
    providedIn: 'root',
    factory: () => CONFIG_PADRAO
});

