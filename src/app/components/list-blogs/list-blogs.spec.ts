import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListBlogs } from './list-blogs';

describe('ListBlogs', () => {
  let component: ListBlogs;
  let fixture: ComponentFixture<ListBlogs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListBlogs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListBlogs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
