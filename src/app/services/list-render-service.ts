import { Injectable } from '@angular/core';
import { Pessoa } from '../Interfaces/Pessoa';

@Injectable({
  providedIn: 'root',
})
export class ListRenderService {
  showAge(pessoa: Pessoa): string {
    return `${pessoa.nome} tem ${pessoa.idade} anos.`;
  }

  removerPessoa(pessoa: Pessoa, pessoas: Pessoa[]): Pessoa[] {
    return pessoas.filter((p) => p !== pessoa);
  }
}
