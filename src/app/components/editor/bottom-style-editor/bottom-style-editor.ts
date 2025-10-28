import {Component, Input, SimpleChanges} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {LucideAngularModule} from 'lucide-angular';
import * as fabric from 'fabric';
import {TextStyleTools} from '../../../utlis/text-style-functions';
import {SaveCanvasService} from '../../../services/save-canvas-service';
import {AlignTools} from '../../../utlis/align-tools';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-bottom-style-editor',
  imports: [
    FormsModule,
    LucideAngularModule,
    MatIconModule
  ],
  templateUrl: './bottom-style-editor.html',
  styleUrl: './bottom-style-editor.css',
  providers: [TextStyleTools,AlignTools]
})
export class BottomStyleEditor {

  @Input() canvas!: fabric.Canvas;
  fontSize: any;

  constructor(private textStyleTools: TextStyleTools,
              private alignTools: AlignTools,
              private saveCanvasService:SaveCanvasService) {
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['canvas'] && this.canvas) {
      this.textStyleTools.setCanvas(this.canvas);
    }
  }

  ngOnInit() {
    this.textStyleTools.setCanvas(this.canvas);
  }

  setCanvas(canvas: any) {
    this.textStyleTools.setCanvas(canvas);
    this.saveCanvasService.setCanvas(canvas);
  }

  toggleBoldSelection(): void {
    this.textStyleTools.toggleBoldSelection()
  }

  toggleItalic(): void {
    this.textStyleTools.toggleItalic()
  }

  toggleUnderline(): void {
    this.textStyleTools.toggleUnderline()
  }

  toggleFontSizeSelection(fontSize: number): void {
    this.textStyleTools.toggleFontSizeSelection(fontSize);
  }

  toggleTextColorSelection(color: string): void {
    this.textStyleTools.toggleTextColorSelection(color);
  }

  toggleHighlightSelection(): void {
    this.textStyleTools.toggleHighlightSelection();
  }

  alignTextRight() {
    this.textStyleTools.alignTextRight();
  }

  alignTextCenter() {
    this.textStyleTools.alignTextCenter();
  }

  alignTextLeft() {
    this.textStyleTools.alignTextLeft();
  }

  alignTextJustify() {
    this.textStyleTools.alignTextJustify();
  }

  alignSelectedVerticalCenter() {
    this.alignTools.alignSelectedHorizontalCenter(this.canvas);
  }

  saveCanvasState(): void {
    this.saveCanvasService.saveCanvasState();
  }

}
