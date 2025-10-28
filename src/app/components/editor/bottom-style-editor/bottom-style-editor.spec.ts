import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BottomStyleEditor } from './bottom-style-editor';

describe('BottomStyleEditor', () => {
  let component: BottomStyleEditor;
  let fixture: ComponentFixture<BottomStyleEditor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BottomStyleEditor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BottomStyleEditor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
