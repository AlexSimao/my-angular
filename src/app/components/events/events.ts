import { Component } from '@angular/core';

@Component({
  selector: 'app-events',
  imports: [],
  templateUrl: './events.html',
  styleUrl: './events.css',
})
export class Events {
  style =
    'background-color: blue; color: white; padding: 10px; border: none; border-radius: 5px; cursor: pointer;';

  switchStyle() {
    this.style =
      this.style ===
      'background-color: blue; color: white; padding: 10px; border: none; border-radius: 5px; cursor: pointer;'
        ? 'background-color: red; color: white; padding: 10px; border: none; border-radius: 5px; cursor: pointer;'
        : 'background-color: blue; color: white; padding: 10px; border: none; border-radius: 5px; cursor: pointer;';
  }
}
