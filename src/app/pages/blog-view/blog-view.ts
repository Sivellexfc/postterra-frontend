import { AfterViewInit, Component, ElementRef, ViewChild, HostListener } from '@angular/core';
import * as fabric from 'fabric';
import {TextWrapperPipe,StyledText} from '../../pipes/text-wrapper-pipe';
import {LucideAngularModule} from 'lucide-angular';
import {BlogService} from '../../auth/services/blog/blog.service';
import {ActivatedRoute, Router} from '@angular/router';
import {jwtDecode} from 'jwt-decode';
import {HttpClient, HttpClientModule} from '@angular/common/http';

@Component({
  imports: [
    LucideAngularModule,HttpClientModule
  ],
  selector: 'app-blog-view',
  templateUrl: './blog-view.html',
  styleUrls: ['./blog-view.css'],
  standalone: true,
})
export class BlogView implements AfterViewInit {

  blogId!: string;
  constructor(private blogService: BlogService,private router: Router,private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.blogId = this.route.snapshot.paramMap.get('id')!;
    console.log('Blog ID:', this.blogId);
  }

  @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;
  canvas!: fabric.Canvas;

  drawingMode = false;

  isPanning = false;
  lastPosX = 0;
  lastPosY = 0;

  private textWrapperPipe = new TextWrapperPipe();
  private readonly MAX_CHARS_PER_LINE = 100;
  private readonly LINE_HEIGHT = 24;
  private readonly FONT_SIZE = 16;
  private readonly FONT_FAMILY = 'Roboto Mono, monospace';

  htmlContent =
        `
        <p><span style="background-color:transparent;color:#000000;">Herhangi bir blog bulunamadı.</span></p>
        `;

  ngAfterViewInit(): void {
    this.initCanvas();
    this.setupEventListeners();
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
      height: height
    });

    this.blogService.get(this.blogId).subscribe({
      next: (res) => {
        if (res.content) {
          this.canvas.clear();
          this.canvas.loadFromJSON(res.content, () => {
            this.canvas.requestRenderAll();
          });
        } else {
          this.renderHtmlToFabric(this.htmlContent);
        }
      },
      error: (err) => {
        console.error('API İçerik yüklenirken hata:', err);
        this.renderHtmlToFabric(this.htmlContent);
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
        zoom = Math.max(0.5, Math.min(10, zoom));
        this.canvas.zoomToPoint(new fabric.Point(evt.offsetX, evt.offsetY), zoom);

        evt.preventDefault();
        evt.stopPropagation();
      }
    });
  }

  toggleDraw() {
    this.drawingMode = !this.drawingMode;
    this.canvas.isDrawingMode = this.drawingMode;

    if (this.drawingMode) {
      if (this.canvas.freeDrawingBrush) {
        (this.canvas.freeDrawingBrush as fabric.PencilBrush).width = 2;
        (this.canvas.freeDrawingBrush as fabric.PencilBrush).color = '#ff0000';
      }
    }
  }

  drawGrid(gridSize: number = 25) {
    const ctx = this.canvas.getContext();
    const width = this.canvas.getWidth();
    const height = this.canvas.getHeight();

    ctx.strokeStyle = '#ccc';
    ctx.lineWidth = 1;

    for(let x = 0; x < width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, height);
      ctx.stroke();
    }

    for(let y = 0; y < height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(width, y + 0.5);
      ctx.stroke();
    }
  }

  clearDrawing() {
    this.canvas.getObjects().forEach((obj: fabric.Object) => {
      if (obj.type === 'path') this.canvas.remove(obj);
    });
  }

  // Font size değiştirme
  changeFontSize(newSize: number) {
    const activeObj = this.canvas.getActiveObject() as fabric.IText;
    if (activeObj && activeObj.type === 'i-text') {
      activeObj.set('fontSize', newSize);
      this.canvas.requestRenderAll();
    }
  }

  toggleBold() {
    const activeObj = this.canvas.getActiveObject() as fabric.IText;
    if (activeObj && activeObj.type === 'i-text') {
      const isBold = activeObj.get('fontWeight') === 'bold';
      activeObj.set('fontWeight', isBold ? 'normal' : 'bold');
      this.canvas.requestRenderAll();
    }
  }

// İtalik toggle
  toggleItalic() {
    const activeObj = this.canvas.getActiveObject() as fabric.IText;
    if (activeObj && activeObj.type === 'i-text') {
      const isItalic = activeObj.get('fontStyle') === 'italic';
      activeObj.set('fontStyle', isItalic ? 'normal' : 'italic');
      this.canvas.requestRenderAll();
    }
  }

// Metin rengi değiştirme
  changeTextColor(color: string) {
    const activeObj = this.canvas.getActiveObject() as fabric.IText;
    if (activeObj && activeObj.type === 'i-text') {
      activeObj.set('fill', color);
      this.canvas.requestRenderAll();
    }
  }

// Marker (arka plan rengi) değiştirme
  changeBackgroundColor(color: string) {
    const activeObj = this.canvas.getActiveObject() as fabric.IText;
    if (activeObj && activeObj.type === 'i-text') {
      activeObj.set('backgroundColor', color);
      this.canvas.requestRenderAll();
    }
  }

  saveDrawing() {
    const dataUrl = this.canvas.toDataURL({
      format: 'png',
      multiplier: 2
    });
    console.log('Canvas Data URL:', dataUrl);
  }

  private renderHtmlToFabric(html: string) {
    const container = document.createElement('div');
    container.innerHTML = html;

    let top = 200;

    Array.from(container.children).forEach(p => {
      const para = p as HTMLElement;

      const styledTexts: StyledText[] = [];
      this.collectStyledTexts(para, styledTexts);

      const lines = this.textWrapperPipe.transform(styledTexts, this.MAX_CHARS_PER_LINE);

      lines.forEach((line: StyledText[]) => {
        let left = 50;

        line.forEach(styledText => {
          const textObj = new fabric.IText(styledText.text, {
            left: left,
            top: top,
            fontSize: this.FONT_SIZE,
            fontFamily: this.FONT_FAMILY,
            fill: styledText.color,
            backgroundColor: styledText.backgroundColor,
            fontStyle: styledText.fontStyle,
            editable: true,
            selectable: true
          });

          this.canvas.add(textObj);
          left += textObj.width!;
        });

        top += this.LINE_HEIGHT;
      });

      top += 10;
    });
    this.canvas.requestRenderAll();
  }

  saveCanvasState() {

    const canvasJson = this.canvas.toJSON();
    const token = localStorage.getItem('token');
    if(!token){
      console.log('token is missing');
      this.router.navigate(['/login']);
      return;
    }

    const decoded: any = jwtDecode(token);
    console.log(decoded);
    const blogData = {
      title: 'Başlık Örneği',
      content: canvasJson,
      authorId: decoded.sub,
      drawingId: undefined
    };

    this.blogService.createBlog(blogData).subscribe(
      {
        next: (res) => {
          console.log("created a blog success");
          console.log(res);
          this.router.navigate(['/home']);
        },
        error: (err) => {
          console.error(err);
        },
        complete: () => {
          this.router.navigateByUrl('/home');
        }

      }
    )

    // Sonuçları konsola yazdır
    console.log("Canvas JSON:", canvasJson);
    // Arzuya göre string olarak da gösterebilirsin:
    console.log("Canvas JSON (string):", JSON.stringify(canvasJson, null, 2));
  }


  addNewText() {
    const centerX = this.canvas.width / 2;
    const centerY = this.canvas.height / 2;
    const newText = new fabric.IText('New Text', {
      left: centerX,
      top: centerY,
      fontSize: this.FONT_SIZE,
      fontFamily: this.FONT_FAMILY,
      fill: '#000',
      editable: true,
      selectable: true
    });
    this.canvas.add(newText);
    this.canvas.setActiveObject(newText);
    this.canvas.requestRenderAll();
  }

  deleteSelected() {
    const activeObject = this.canvas.getActiveObject();
    if (activeObject) {
      this.canvas.remove(activeObject);
      this.canvas.requestRenderAll();
    }
  }

  addRectangle() {
    const centerX = this.canvas.getWidth() / 2;
    const centerY = this.canvas.getHeight() / 2;
    const rect = new fabric.Rect({
      left: centerX - 50,
      top: centerY - 30,
      width: 120,
      height: 72,
      fill: '#ffffff', // örnek renk
      stroke: '#595959',  // kenar rengi
      strokeWidth: 1,
      selectable: true,
      originX: 'center',
      originY: 'center',
      rx: 10,   // yatay köşe yarıçapı
      ry: 10
    });

    this.canvas.add(rect);
    this.canvas.setActiveObject(rect);
    this.canvas.requestRenderAll();
  }

  toggleDrawingMode() {
    this.drawingMode = !this.drawingMode;
    this.canvas.isDrawingMode = this.drawingMode;

    if (this.drawingMode) {
      // Yeni pencil brush oluştur ve ayarla
      this.canvas.freeDrawingBrush = new fabric.PencilBrush(this.canvas);
      this.canvas.freeDrawingBrush.color = '#ff1744'; // İstediğiniz renk
      this.canvas.freeDrawingBrush.width = 3;          // Kalınlık
    }

    this.canvas.requestRenderAll();
  }




  private collectStyledTexts(element: HTMLElement, result: StyledText[]) {
    element.childNodes.forEach(node => {
      if (node.nodeType === 3) {
        // Text node
        const text = node.textContent || '';
        if (text.trim()) {
          result.push({
            text: text,
            color: '#000',
            backgroundColor: 'transparent',
            fontStyle: 'normal'
          });
        }
      } else if (node.nodeType === 1) {
        const el = node as HTMLElement;

        if (el.nodeName === 'SPAN') {
          this.collectStyledTexts(el, result);
        } else if (el.nodeName === 'MARK') {
          const bgColor = el.classList.contains('marker-yellow') ? 'yellow' :
            el.classList.contains('marker-green') ? 'lightgreen' : 'transparent';
          result.push({
            text: el.textContent || '',
            color: el.style.color || '#000',
            backgroundColor: bgColor,
            fontStyle: 'normal'
          });
        } else if (el.nodeName === 'I') {
          result.push({
            text: el.textContent || '',
            color: '#000',
            backgroundColor: 'transparent',
            fontStyle: 'italic'
          });
        } else {
          this.collectStyledTexts(el, result);
        }
      }
    });
  }
}
