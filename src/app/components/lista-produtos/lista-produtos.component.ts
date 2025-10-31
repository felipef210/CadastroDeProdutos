import { Component, inject, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { Produto } from '../../core/interfaces/produto';
import { ProdutosService } from '../../core/services/produtos.service';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { DialogComponent } from '../dialog/dialog.component';
import { CurrencyPipe } from '@angular/common';
import { LOCALE_ID } from '@angular/core';
import localePt from '@angular/common/locales/pt';
import { registerLocaleData } from '@angular/common';
import { RouterLink } from "@angular/router";

registerLocaleData(localePt);

@Component({
  selector: 'app-lista-produtos',
  imports: [MatIconModule, MatButtonModule, MatDialogModule, CurrencyPipe, RouterLink],
  templateUrl: './lista-produtos.component.html',
  styleUrl: './lista-produtos.component.scss',
  providers: [{ provide: LOCALE_ID, useValue: 'pt-BR' }]
})
export class ListaProdutosComponent implements OnInit, OnChanges {
  readonly dialog = inject(MatDialog);
  produtos: Produto[] = [];
  produtosFiltrados: Produto[] = [];

  @Input()
  filtro: string = '';

  private produtosService: ProdutosService = inject (ProdutosService);   
  
  ngOnInit() {
    this.produtosService.getProdutos().subscribe((response) => {
      this.produtos = response.reverse();
      this.produtosFiltrados = this.produtos;
    });
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['filtro'])
      this.aplicarFiltro();
  }

  aplicarFiltro() {
    if (this.filtro === '') {
      this.produtosFiltrados = [...this.produtos];
      return;
    }

    console.log(this.filtro);

    this.produtosFiltrados = this.produtos.filter(p => p.nome.toLowerCase().includes(this.filtro));
  }

  openDialog(id: string) {
    this.dialog.open(DialogComponent, { width: '400px', data: { id } });
  }
}
