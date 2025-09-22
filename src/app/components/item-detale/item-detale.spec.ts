import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemDetale } from './item-detale';

describe('ItemDetale', () => {
  let component: ItemDetale;
  let fixture: ComponentFixture<ItemDetale>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemDetale]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ItemDetale);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
