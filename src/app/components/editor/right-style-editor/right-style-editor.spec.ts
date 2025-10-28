import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RightStyleEditor } from './right-style-editor';

describe('RightStyleEditor', () => {
  let component: RightStyleEditor;
  let fixture: ComponentFixture<RightStyleEditor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RightStyleEditor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RightStyleEditor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
