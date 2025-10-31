import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ProdutosComponent } from './pages/produtos/protudos.component';
import { CriaEditaProdutoComponent } from './pages/cria-edita-produto/cria-edita-produto.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'lista-produtos', component: ProdutosComponent },
    { path: 'cria-produtos', component: CriaEditaProdutoComponent },
    { path: 'edita-produtos/:id', component: CriaEditaProdutoComponent },
    { path: '**', redirectTo: '' }
];
