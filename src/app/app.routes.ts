import { Routes } from '@angular/router';
import { ListRender } from './components/list-render/list-render';
import { FirstComponent } from './components/first-component/first-component';
import { Events } from './components/events/events';
import { TwoWayDataBinding } from './components/two-way-data-binding/two-way-data-binding';

export const routes: Routes = [
  // { path: '', component: FirstComponent },
  { path: 'list', component: ListRender },
  { path: 'events', component: Events },
  { path: 'binding', component: TwoWayDataBinding },
];
