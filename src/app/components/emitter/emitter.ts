import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-emitter',
  imports: [],
  templateUrl: './emitter.html',
  styleUrl: './emitter.css',
})
export class Emitter {
  @Output() changeNum: EventEmitter<number> = new EventEmitter();
  event(): void {
    const num = Math.floor(Math.random() * 100);
    this.changeNum.emit(num);
  }
}
