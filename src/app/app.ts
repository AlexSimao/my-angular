import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { FirstComponent } from './components/first-component/first-component';
import { ParentData } from './components/parent-data/parent-data';
import { IfRender } from "./components/if-render/if-render";
import { Events } from "./components/events/events";
import { ListRender } from "./components/list-render/list-render";
import { TwoWayDataBinding } from "./components/two-way-data-binding/two-way-data-binding";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FirstComponent, ParentData, IfRender, Events, ListRender, TwoWayDataBinding],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title = signal('hora-de-codar-curso');
}
