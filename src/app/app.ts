import { Component, Signal, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FirstComponent } from './components/first-component/first-component';
import { ParentData } from './components/parent-data/parent-data';
import { IfRender } from "./components/if-render/if-render";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FirstComponent, ParentData, IfRender],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title = signal('hora-de-codar-curso');
}
