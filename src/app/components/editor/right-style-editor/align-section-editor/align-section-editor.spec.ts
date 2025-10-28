import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlignSectionEditor } from './align-section-editor';

describe('AlignSectionEditor', () => {
  let component: AlignSectionEditor;
  let fixture: ComponentFixture<AlignSectionEditor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlignSectionEditor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlignSectionEditor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
