import { Component, inject, input, InputSignal, OnInit } from '@angular/core';
import { AsyncPipe, CurrencyPipe, NgClass } from '@angular/common';
import { ProdutosService } from '../../core/services/produtos.service';
import { Observable } from 'rxjs';
import { LOCALE_ID } from '@angular/core';
import localePt from '@angular/common/locales/pt';
import { registerLocaleData } from '@angular/common';

registerLocaleData(localePt);

@Component({
  selector: 'app-card',
  imports: [NgClass, AsyncPipe, CurrencyPipe],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
  providers: [{ provide: LOCALE_ID, useValue: 'pt-BR' }]
})
export class CardComponent implements OnInit {
  background: InputSignal<'rosa' | 'azul' | 'verde'> = input<'rosa' | 'azul' | 'verde'>('rosa');
  caminhoImagem: InputSignal<string> = input.required<string>();
  textoCard: InputSignal<string> = input.required<string>();

  valorExibir$!: Observable<number>;

  private produtosService = inject(ProdutosService);

  ngOnInit() {
    this.selecionarConteudoCard();
  }
  
  selecionarConteudoCard() {
    if (this.background() === 'rosa')
      this.valorExibir$ = this.produtosService.getQuantidadeProdutos();

    else if (this.background() === 'azul')
      this.valorExibir$ = this.produtosService.getEstoqueTotal();  

    else
      this.valorExibir$ = this.produtosService.getValorTotalProdutos();
  }
}
