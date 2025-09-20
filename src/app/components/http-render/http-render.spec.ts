import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HttpRender } from './http-render';

describe('HttpRender', () => {
  let component: HttpRender;
  let fixture: ComponentFixture<HttpRender>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpRender]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HttpRender);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
