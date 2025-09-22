import { Routes } from '@angular/router';
import { ListRender } from './components/list-render/list-render';
import { FirstComponent } from './components/first-component/first-component';
import { Events } from './components/events/events';
import { TwoWayDataBinding } from './components/two-way-data-binding/two-way-data-binding';
import { HttpRender } from './components/http-render/http-render';
import { ItemDetale } from './components/item-detale/item-detale';

export const routes: Routes = [
  // { path: '', component: FirstComponent },
  { path: 'list', component: ListRender },
  { path: 'events', component: Events },
  { path: 'binding', component: TwoWayDataBinding },
  { path: 'http', component: HttpRender },
  { path: 'http/:id', component: ItemDetale },
];
