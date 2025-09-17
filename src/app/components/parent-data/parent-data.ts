import { Component, Input, signal } from '@angular/core';
import { App } from '../../app';

@Component({
  selector: 'app-parent-data',
  imports: [],
  templateUrl: './parent-data.html',
  styleUrl: './parent-data.css',
})
export class ParentData {
  textColor: string = 'red';
  bgColor: string = 'black';

  @Input()
  title = signal('');
}
