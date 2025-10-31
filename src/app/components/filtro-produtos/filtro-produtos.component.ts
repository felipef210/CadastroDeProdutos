import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-filtro-produto',
  imports: [FormsModule],
  templateUrl: './filtro-produtos.component.html',
  styleUrl: './filtro-produtos.component.scss'
})
export class FiltroProdutosComponent {
  @Output()
  filtroChange = new EventEmitter<string>();
  
  filtro: string = '';

  enviarFiltro(valor: string) {
    this.filtroChange.emit(valor);
  }

}
