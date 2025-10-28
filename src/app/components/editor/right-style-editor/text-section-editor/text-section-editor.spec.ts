import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextSectionEditor } from './text-section-editor';

describe('TextSectionEditor', () => {
  let component: TextSectionEditor;
  let fixture: ComponentFixture<TextSectionEditor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextSectionEditor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TextSectionEditor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
