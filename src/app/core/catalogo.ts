import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Produto } from '../models/produto';

@Service()
export class Catalogo {
  private readonly http = inject(HttpClient);

  listar(): Observable<Produto[]> {
    return this.http.get<Produto[]>('/api/produtos.json');
  }

  //busca produto por id
  porId(id: number): Observable<Produto | undefined> {
    return this.listar().pipe(
      map((produtos) => produtos.find((produto) => produto.id === id))
    );
  }
}
