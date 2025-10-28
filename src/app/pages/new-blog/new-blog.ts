import { AfterViewInit, Component, ElementRef, ViewChild, HostListener } from '@angular/core';
import * as fabric from 'fabric';
import {TextWrapperPipe,StyledText} from '../../pipes/text-wrapper-pipe';
import {LucideAngularModule} from 'lucide-angular';
import {BlogService} from '../../auth/services/blog/blog.service';
import {Router} from '@angular/router';
import {jwtDecode} from 'jwt-decode';
import {FormsModule} from '@angular/forms';
import {FabricObject} from 'fabric';
import {BoxStyleTools} from '../../utlis/box-style-tools';
import {AlignTools} from '../../utlis/align-tools';
import {BottomStyleEditor} from '../../components/editor/bottom-style-editor/bottom-style-editor';
import {CommonModule} from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  imports: [
    LucideAngularModule,
    FormsModule,
    BottomStyleEditor,
    CommonModule,
    MatIconModule
  ],
  selector: 'app-new-blog',
  templateUrl: './new-blog.html',
  styleUrls: ['./new-blog.css'],
  standalone: true,
})
export class NewBlog implements AfterViewInit {
currentTool: any;
setTool(arg0: string) {
throw new Error('Method not implemented.');
}
sendToBack() {
throw new Error('Method not implemented.');
}
sendBackward() {
throw new Error('Method not implemented.');
}
bringForward() {
throw new Error('Method not implemented.');
}
bringToFront() {
throw new Error('Method not implemented.');
}
align(arg0: string) {
throw new Error('Method not implemented.');
}
addImage() {
throw new Error('Method not implemented.');
}

  constructor(private blogService: BlogService,private router: Router) {}

  @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild(BottomStyleEditor) bottomStyleEditor!: BottomStyleEditor;
  canvas!: fabric.Canvas;

  boxStyleTools = new BoxStyleTools();
  alignTools = new AlignTools();

  drawingMode = false;

  isPanning = false;
  lastPosX = 0;
  lastPosY = 0;

  selectedObject: fabric.Object | null | undefined = null;

  private readonly FONT_SIZE = 16;
  private readonly FONT_FAMILY = 'Roboto Mono, monospace';

  private pageWidth = 800;
  private pageHeight = 1120;

  ngAfterViewInit(): void {
    this.initCanvas();
    this.setupEventListeners();
    this.canvas.on('selection:updated', this.updateSelectedObject.bind(this));
    this.canvas.on('selection:created', this.updateSelectedObject.bind(this));
    this.canvas.on('selection:cleared', () => (this.selectedObject = null));
    if (this.bottomStyleEditor) {
      this.bottomStyleEditor.canvas = this.canvas;
      this.bottomStyleEditor.setCanvas(this.canvas);
    }
  }

  updateSelectedObject() {
    this.selectedObject = this.canvas.getActiveObject();
    console.log(this.selectedObject?.type);
  }

  @HostListener('window:resize')
  onResize() {
    this.resizeCanvas();
  }

  private initCanvas(): void {
    const width = window.innerWidth;
    const height = window.innerHeight;

    this.canvas = new fabric.Canvas(this.canvasRef.nativeElement, {
      backgroundColor: 'white',
      selection: true,
      width: width,
      height: height,
      enableRetinaScaling: true
    });
    const centerX = width / 2;
    const centerY = height / 2;

    const lineLength = 10000;
    const horizontalLine = new fabric.Line([-lineLength/2, centerY +400, lineLength/2, centerY + 400], {
      stroke: '#ccc',
      strokeWidth: 1,
      selectable: false,
      evented: false,
      originX: 'center'
    });

    const horizontalLineTop = new fabric.Line([-lineLength/2, centerY - 400, lineLength/2, centerY - 400], {
      stroke: '#ccc',
      strokeWidth: 1,
      selectable: false,
      evented: false,
      originX: 'center'
    });
    
    const verticalLine = new fabric.Line([centerX, -lineLength/2, centerX, lineLength/2], {
      stroke: '#ccc',
      strokeWidth: 1,
      selectable: false,
      evented: false,
      originY: 'center'
    });

    this.canvas.add(horizontalLine, verticalLine, horizontalLineTop);
    this.canvas.on('object:scaling', (e) => {
      const obj = e.target;
      if (obj && obj.type === 'textbox') {
        const scaledWidth = obj.width! * obj.scaleX!;
        obj.set({
          width: scaledWidth,
          scaleX: 1,
          scaleY: 1
        });

        obj.set({
          left: obj.left! - (scaledWidth - obj.width!) / 2
        });
      }
    });
  }

  private resizeCanvas(): void {
    const width = window.innerWidth;
    const height = window.innerHeight;

    this.canvas.setDimensions({
      width: width,
      height: height
    });

    this.canvas.requestRenderAll();
  }

  private setupEventListeners(): void {
    this.canvas.on('mouse:down', (opt) => {
      const evt = opt.e as MouseEvent;
      if (evt.altKey) {
        this.isPanning = true;
        this.lastPosX = evt.clientX;
        this.lastPosY = evt.clientY;
        this.canvas.selection = false;
      }
    });

    this.canvas.on('mouse:move', (opt) => {
      if (this.isPanning) {
        const evt = opt.e as MouseEvent;
        const vpt = this.canvas.viewportTransform!;
        vpt[4] += evt.clientX - this.lastPosX;
        vpt[5] += evt.clientY - this.lastPosY;
        this.canvas.requestRenderAll();
        this.lastPosX = evt.clientX;
        this.lastPosY = evt.clientY;
      }
    });

    this.canvas.on('mouse:up', () => {
      this.isPanning = false;
      this.canvas.selection = true;
    });

    this.canvas.on('mouse:wheel', (opt) => {
      const evt = opt.e as WheelEvent;

      if (evt.metaKey) {
        let zoom = this.canvas.getZoom();
        zoom *= 0.999 ** evt.deltaY;
        zoom = Math.max(0.2, Math.min(100, zoom));
        this.canvas.zoomToPoint(new fabric.Point(evt.offsetX, evt.offsetY), zoom);
        evt.preventDefault();
        evt.stopPropagation();
      }
    });
  }

  fontSize: any;
  replaceUndefinedWithNull(obj: any): any {
    if (obj === undefined) return null;
    if (obj === null) return null;
    if (Array.isArray(obj)) return obj.map(item => this.replaceUndefinedWithNull(item));
    if (typeof obj === 'object') {
      const out: any = {};
      for (const [k, v] of Object.entries(obj)) {
        out[k] = this.replaceUndefinedWithNull(v);
      }
      return out;
    }
    return obj;
  }

  addNewText() {
    const centerX = this.canvas.width / 2;
    const centerY = this.canvas.height / 2;
    const newText = new fabric.Textbox('New Text', {
      left: centerX,
      top: centerY,
      fontSize: this.FONT_SIZE,
      fontFamily: this.FONT_FAMILY,
      fill: '#000',
      editable: true,
      selectable: true,
      objectCaching: false,
      textCaching: false,
      originX: 'center',
      originY: 'center',
    });
    this.canvas.add(newText);
    this.canvas.setActiveObject(newText);
    this.canvas.requestRenderAll();
  }

  deleteSelected() {
    const activeObjects = this.canvas.getActiveObjects();
    if (activeObjects) {
      activeObjects.forEach(obj => this.canvas.remove(obj));
      this.canvas.discardActiveObject();
      this.canvas.requestRenderAll();
    }
  }

  addBox() {
    this.boxStyleTools.addRectangle(this.canvas, 0, 0, 120, 72);
  }

  alignSelectedVerticalCenter() {
    this.alignTools.alignSelectedHorizontalCenter(this.canvas);
  }

  get roundedValue(): number {
    const rect = this.selectedObject as any;
    if (rect && rect.type === 'rect' && typeof rect.rx === 'number') {
      return rect.rx;
    }
    return 0;
  }

  updateProperty(prop: string, event: Event) {
    const input = event.target as HTMLInputElement;
    let value: string | number = input.value;

    if (prop === 'fill' || prop === 'stroke') {
      this.boxStyleTools.updateRectangleStyle(this.canvas, { [prop]: value });
      return;
    }

    if (prop === 'rx') {
      const numericValue = parseFloat(value);
      if (!isNaN(numericValue)) {
        const activeObject = this.canvas.getActiveObject() as any;
        if (activeObject && activeObject.type === 'rect') {
          activeObject.set({ rx: numericValue, ry: numericValue });
          this.canvas.requestRenderAll();
        }
      }
      return;
    }

    const numericValue = parseFloat(value);
    if (!isNaN(numericValue)) {
      this.boxStyleTools.updateRectangleStyle(this.canvas, { [prop]: numericValue });
    }
  }

  getStrokeColor(): string {
    const active = this.selectedObject;
    if (!active) return '#000000';
    const stroke = (active as any).stroke;
    return typeof stroke === 'string' ? stroke : '#000000';
  }

  getFillColor(): string {
    const active = this.selectedObject;
    if (!active) return '#ffffff';
    const fill = (active as any).fill;
    return typeof fill === 'string' ? fill : '#ffffff';
  }

  toggleDrawingMode() {
    this.drawingMode = !this.drawingMode;
    this.canvas.isDrawingMode = this.drawingMode;

    if (this.drawingMode) {
      this.canvas.freeDrawingBrush = new fabric.PencilBrush(this.canvas);
      this.canvas.freeDrawingBrush.color = '#ff1744';
      this.canvas.freeDrawingBrush.width = 3;
    }
    this.canvas.requestRenderAll();
  }
}
