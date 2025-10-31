import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Produto } from '../interfaces/produto';

@Injectable({
  providedIn: 'root'
})
export class ProdutosService {
  private readonly apiUrl: string = environment.apiUrl;

  constructor(private http: HttpClient) { }

  // ---------------------------- Sessão CRUD ---------------------------- //

  getProdutos(): Observable<Produto[]> {
    return this.http.get<Produto[]>(`${this.apiUrl}`);
  }

  getProdutoById(id: string): Observable<Produto> {
    return this.http.get<Produto>(`${this.apiUrl}/${id}`);
  }

  postProduto(produto: Produto): Observable<Produto> {
    return this.http.post<Produto>(this.apiUrl, produto);
  }

  putProduto(id: string, produto: Produto): Observable<Produto> {
    return this.http.put<Produto>(`${this.apiUrl}/${id}`, produto);
  }

  deleteProduto(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // ---------------------------------------------------------------------- //

  getQuantidadeProdutos(): Observable<number> {
    return this.getProdutos().pipe(
      map(produtos => produtos.length)
    );
  }

  getEstoqueTotal(): Observable<number> {
    return this.getProdutos().pipe(
      map((produtos: Produto[]) => produtos.reduce((estoque, produto) => estoque + produto.estoque, 0))
    )
  }

  getValorTotalProdutos(): Observable<number> {
    return this.getProdutos().pipe(
      map((produtos: Produto[]) => 
        produtos.reduce((total, produto) => total + produto.preco, 0)
      )
    )
  }
}
