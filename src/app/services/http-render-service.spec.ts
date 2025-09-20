import { TestBed } from '@angular/core/testing';

import { HttpRenderService } from './http-render-service';

describe('HttpRenderService', () => {
  let service: HttpRenderService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HttpRenderService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
