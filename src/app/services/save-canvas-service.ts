import * as fabric from 'fabric';
import {jwtDecode} from 'jwt-decode';
import {BlogService} from '../auth/services/blog/blog.service';
import {Router} from '@angular/router';
import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SaveCanvasService {
  canvas!: fabric.Canvas;

  constructor(private blogService: BlogService,private router: Router) {
  }

  setCanvas(canvas: fabric.Canvas) {
    this.canvas = canvas;
  }

  saveCanvasState() {
    if (!this.canvas) {
      console.warn('Canvas henüz hazır değil.');
      return;
    }
    console.log('Canvas objects:', this.canvas.getObjects());
    const safeObjects = this.canvas.getObjects().map((obj: fabric.Object) => this.safeSerializeObject(obj));
    const canvasJson = {
      objects: safeObjects,
      background: this.replaceUndefinedWithNull((this.canvas as any).background),
      width: this.canvas.getWidth(),
      height: this.canvas.getHeight(),
      // istersen viewportTransform, zoom vb. ekle
      viewportTransform: this.replaceUndefinedWithNull((this.canvas as any).viewportTransform)
    };

    const token = localStorage.getItem('token');
    if (!token) {
      console.log('token is missing');
      this.router.navigate(['/login']);
      return;
    }
    const decoded: any = jwtDecode(token);

    const blogData = {
      title: 'Başlık Örneği',
      content: canvasJson,       // safe JSON
      authorId: decoded.sub,
      drawingId: "6524bc1f3f5cdd83f41bfe91"
    };

    this.blogService.createBlog(blogData).subscribe({
      next: (res) => {
        console.log('created a blog success', res);
        this.router.navigate(['/home']);
      },
      error: (err) => {
        console.error(err);
      },
      complete: () => {
        this.router.navigateByUrl('/home');
      }
    });
  }

  safeSerializeObject(obj: fabric.Object): any {
    try {
      const o = (obj as any).toObject([
        'styles',
        'selectable',
        'editable'
      ]);
      return this.replaceUndefinedWithNull(o);
    } catch (err) {
      // 2) Hata olursa, tip bazlı minimal yedek oluştur
      const base: any = {
        type: obj.type,
        left: (obj as any).left ?? null,
        top: (obj as any).top ?? null,
        scaleX: (obj as any).scaleX ?? null,
        scaleY: (obj as any).scaleY ?? null,
        width: (obj as any).width ?? null,
        height: (obj as any).height ?? null,
        angle: (obj as any).angle ?? null,
        fill: (obj as any).fill ?? null,
        stroke: (obj as any).stroke ?? null,
        strokeWidth: (obj as any).strokeWidth ?? null,
        originX: (obj as any).originX ?? null,
        originY: (obj as any).originY ?? null,
      };

      // text için ek alanlar
      if ((obj as any).text !== undefined) {
        base.text = (obj as any).text ?? null;
        base.fontSize = (obj as any).fontSize ?? null;
        base.fontFamily = (obj as any).fontFamily ?? null;
      }

      // path için temel path verisini ekle (eğer varsa)
      if ((obj as any).path) {
        try {
          base.path = this.replaceUndefinedWithNull((obj as any).path);
        } catch (e) {
          base.path = null;
        }
      }

      // pattern / gradient/ fill gibi karmaşık alanları null yap
      if ((obj as any).fill && typeof (obj as any).fill === 'object') {
        base.fill = null;
      }

      return this.replaceUndefinedWithNull(base);
    }
  }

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

}
