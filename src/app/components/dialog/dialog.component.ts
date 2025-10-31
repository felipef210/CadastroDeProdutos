import { Component, Inject, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { ListaProdutosComponent } from '../lista-produtos/lista-produtos.component';
import { ProdutosService } from '../../core/services/produtos.service';

@Component({
  selector: 'app-dialog',
  imports: [MatDialogModule],
  templateUrl: './dialog.component.html',
  styleUrl: './dialog.component.scss'
})
export class DialogComponent {
  private produtosService = inject(ProdutosService);

  constructor(private dialogRef: MatDialogRef<DialogComponent>, @Inject(MAT_DIALOG_DATA) public data: { id: string }) {}

  deletarProduto() {
    this.produtosService.deleteProduto(this.data.id).subscribe({
      next: () => {
        this.cancelar();
        window.location.reload();
      },

      error: err => {
        console.log('Ocorreu um erro ao deletar o livro.', err);
      }
    })
  }

  cancelar() {
    this.dialogRef.close(false);
  }
}
