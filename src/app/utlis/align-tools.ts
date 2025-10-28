import * as fabric from 'fabric';

export class AlignTools {


  alignSelectedVerticalCenter(canvas: fabric.Canvas) {
    const objects = canvas.getActiveObjects();
    const canvasCenterY = canvas.getHeight()! / 2;
    objects.forEach(obj => {
      obj.set('top', canvasCenterY);
      obj.setCoords();
    });
    canvas.requestRenderAll();
  }

  alignSelectedHorizontalCenter(canvas: fabric.Canvas) {
    const objects = canvas.getActiveObjects();
    if (!objects.length) return;

    const avgCenterX =
      objects.reduce((sum, obj) => sum + (obj.left! + obj.getScaledWidth() / 2), 0) / objects.length;

    objects.forEach(obj => {
      const halfWidth = obj.getScaledWidth() / 2;
      obj.set('left', avgCenterX - halfWidth);
      obj.setCoords();
    });

    if (objects[0].canvas) {
      objects[0].canvas.requestRenderAll();
    }
  }

}
