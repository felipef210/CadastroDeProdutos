import { Component, inject, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProdutosService } from '../../core/services/produtos.service';
import { Produto } from '../../core/interfaces/produto';
import { inteiroValidator } from '../../core/functions/estoqueValidator';
import { apenasNumerosValidator } from '../../core/functions/apenasNumerosValidator';

@Component({
  selector: 'app-cria-edita-produto',
  imports: [MatFormFieldModule, MatInputModule, MatSelectModule, MatIconModule, RouterLink, ReactiveFormsModule],
  templateUrl: './cria-edita-produto.component.html',
  styleUrl: './cria-edita-produto.component.scss'
})
export class CriaEditaProdutoComponent implements OnInit {
  form!: FormGroup;
  id?: string | null;
  modoEdicao: boolean = false;

  titulo: string = 'Novo produto';
  subtitulo: string = 'Adicione um novo produto ao seu catálogo';

  private route: ActivatedRoute = inject(ActivatedRoute);
  private router: Router = inject(Router);
  private formBuilder: FormBuilder = inject(FormBuilder);
  private produtosService: ProdutosService = inject(ProdutosService);

  ngOnInit() {
    this.form = this.formBuilder.group({
      nome: [null, Validators.required],
      descricao: [null],
      categoria: [null, Validators.required],
      preco: [null, [Validators.required, apenasNumerosValidator()]],
      estoque: [null, [Validators.required, inteiroValidator()]]
    })


    this.id = this.route.snapshot.paramMap.get('id');

    if (this.id) {
      this.modoEdicao = true;
      this.titulo = 'Editar produto';
      this.subtitulo = 'Edite um produto do seu catálogo';
      this.carregarFormulario();
    }
  }

  carregarFormulario() {
    this.produtosService.getProdutoById(this.id!).subscribe((produto) => {
      this.form.patchValue({
        nome: produto.nome,
        descricao: produto.descricao,
        categoria: produto.categoria,
        preco: String(produto.preco),
        estoque: produto.estoque
      });
    });
  }

  saveChanges() {
    if (this.form.invalid)
      return;

    const produto: Produto = {
      ...this.form.value,
      preco: Number(this.form.value.preco?.replace(',', '.')),
      estoque: Number(this.form.value.estoque)
    };

    if (this.modoEdicao) {
      this.produtosService.putProduto(this.id!, produto).subscribe({
        next: () => {
          this.router.navigate(['/lista-produtos']);
        },

        error: err => {
          console.log('Ocorreu um erro ao atualizar o produto', err);
        }
      });

      return;
    }

    this.produtosService.postProduto(produto).subscribe({
      next: () => {
        this.router.navigate(['/lista-produtos']);
      },

      error: err => {
        console.log('Ocorreu um erro ao criar o produto', err);
      }
    });
  }
}
