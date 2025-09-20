import { Component, signal } from '@angular/core';
import { HttpRenderService } from '../../services/http-render-service';
import { User } from '../../Interfaces/User';

@Component({
  selector: 'app-http-render',
  imports: [],
  templateUrl: './http-render.html',
  styleUrl: './http-render.css',
})
export class HttpRender {
  // users: User[] = [];
  users = signal<User[]>([]);

  constructor(private httpRenderService: HttpRenderService) {
    this.getUsers();
  }

  getUsers(): void {
    this.httpRenderService.getUsers().subscribe((data: User[]) => {
      // this.users = data;
      this.users.set(data);
      console.log(this.users());
    });
  }
}
