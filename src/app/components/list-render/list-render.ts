import { Component } from '@angular/core';
import { Pessoa } from '../../Interfaces/Pessoa';

@Component({
  selector: 'app-list-render',
  imports: [],
  templateUrl: './list-render.html',
  styleUrl: './list-render.css',
})
export class ListRender {
  detalhes: string = '';

  showAge(pessoa: Pessoa) {
    this.detalhes = `${pessoa.nome} tem ${pessoa.idade} anos.`;
  }

  pessoas: Pessoa[] = [
    { nome: 'Alex', idade: 25, UF: 'SP' },
    { nome: 'Maria', idade: 30, UF: 'RJ' },
    { nome: 'João', idade: 28, UF: 'MG' },
    { nome: 'Ana', idade: 22, UF: 'RS' },
    { nome: 'Pedro', idade: 35, UF: 'BA' },
    { nome: 'Carla', idade: 27, UF: 'SC' },
    { nome: 'Lucas', idade: 29, UF: 'PR' },
    { nome: 'Mariana', idade: 24, UF: 'ES' },
    { nome: 'Rafael', idade: 31, UF: 'CE' },
    { nome: 'Juliana', idade: 26, UF: 'PE' },
  ];
}
