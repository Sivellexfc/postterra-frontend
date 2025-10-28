import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RectSectionEditor } from './rect-section-editor';

describe('RectSectionEditor', () => {
  let component: RectSectionEditor;
  let fixture: ComponentFixture<RectSectionEditor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RectSectionEditor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RectSectionEditor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
