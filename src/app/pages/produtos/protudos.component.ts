import { Component } from '@angular/core';
import { CardComponent } from "../../components/card/card.component";
import { FiltroProdutosComponent } from "../../components/filtro-produtos/filtro-produtos.component";
import { ListaProdutosComponent } from '../../components/lista-produtos/lista-produtos.component';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-produtos',
  imports: [CardComponent, FiltroProdutosComponent, ListaProdutosComponent, RouterLink],
  templateUrl: './produtos.component.html',
  styleUrl: './produtos.component.scss'
})
export class ProdutosComponent {
  filtro: string = '';


  filtrarProdutos(texto: string) {
    this.filtro = texto.toLowerCase();
  }
}
