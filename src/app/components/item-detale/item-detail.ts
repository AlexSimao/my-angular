import { Component, signal } from '@angular/core';
import { HttpRenderService } from '../../services/http-render-service';
import { User } from '../../Interfaces/User';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-item-detale',
  imports: [],
  templateUrl: './item-detail.html',
  styleUrl: './item-detail.css',
})
export class ItemDetail {
  user = signal<User>({} as User);

  constructor(
    private httpRenderService: HttpRenderService,
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) {
    this.getUser();
  }

  getUser(): void {
    const id = Number(this.activatedRoute.snapshot.paramMap.get('id'));
    this.httpRenderService.getUser(id).subscribe((data: User) => {
      this.user.set(data);
      console.log(this.user());
    });
  }

  remove(user: User): void {
    this.httpRenderService.removeUser(user.id).subscribe(() => {
      this.router.navigate(['/http']);
    });
  }
}
