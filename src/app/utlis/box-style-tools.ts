import * as fabric from 'fabric';

export class BoxStyleTools {

  addRectangle(canvas: fabric.Canvas, x: number, y: number, width: number, height: number) {
    const centerX = canvas.getWidth() / 2;
    const centerY = canvas.getHeight() / 2;

    const rect = new fabric.Rect({
      left: centerX - 50,
      top: centerY - 30,
      width: 120,
      height: 72,
      fill: '#ffffff', // örnek renk
      stroke: '#828282',  // kenar rengi
      strokeWidth: 1.5,
      strokeUniform: true,
      selectable: true,
      originX: 'center',
      originY: 'center',
      objectCaching: false,
      textCaching: false
    });

    canvas.add(rect);
    canvas.setActiveObject(rect);
    canvas.requestRenderAll();
  }

  updateRectangleStyle(
    canvas: fabric.Canvas,
    style: {
      width?: number;
      height?: number;
      fill?: string;
      stroke?: string;
      strokeWidth?: number;
      angle?: number;
    }
  ) {
    const activeObject = canvas.getActiveObject();

    if (activeObject && activeObject.type === 'rect') {
      const rect = activeObject as fabric.Rect;

      // Basit stiller
      if (style.fill) rect.set('fill', style.fill);
      if (style.stroke) rect.set('stroke', style.stroke);
      if (style.strokeWidth != null) rect.set('strokeWidth', style.strokeWidth);
      if (style.angle != null) rect.set('angle', style.angle);

      // Width değişimi
      if (style.width != null) {
        const originalWidth = rect.width ?? 0;
        const currentScaleX = rect.scaleX ?? 1;
        const currentTotalWidth = originalWidth * currentScaleX;
        if (currentTotalWidth > 0) {
          const scaleFactor = style.width / currentTotalWidth;
          rect.set('scaleX', currentScaleX * scaleFactor);
        }
      }

      // Height değişimi
      if (style.height != null) {
        const originalHeight = rect.height ?? 0;
        const currentScaleY = rect.scaleY ?? 1;
        const currentTotalHeight = originalHeight * currentScaleY;
        if (currentTotalHeight > 0) {
          const scaleFactor = style.height / currentTotalHeight;
          rect.set('scaleY', currentScaleY * scaleFactor);
        }
      }

      canvas.requestRenderAll();
    }
  }


}
