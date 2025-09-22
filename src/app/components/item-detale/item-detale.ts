import { Component, signal } from '@angular/core';
import { HttpRenderService } from '../../services/http-render-service';
import { User } from '../../Interfaces/User';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-item-detale',
  imports: [],
  templateUrl: './item-detale.html',
  styleUrl: './item-detale.css',
})
export class ItemDetale {
  user = signal<User>({} as User);

  constructor(private httpRenderService: HttpRenderService, private route: ActivatedRoute) {
    this.getUser();
  }

  getUser(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.httpRenderService.getUser(id).subscribe((data: User) => {
      this.user.set(data);
      console.log(this.user());
    });
  }
}
