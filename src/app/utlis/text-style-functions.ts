import * as fabric from 'fabric';

export class TextStyleTools {

  canvas!: fabric.Canvas;

  setCanvas(canvas: fabric.Canvas) {
    this.canvas = canvas;
  }

  toggleBoldSelection(){
    const activeObj = this.canvas.getActiveObject() as fabric.Textbox;
    if (activeObj && (activeObj.type === 'textbox' || activeObj.type === 'i-text') && activeObj.isEditing) {
      const selectionStart = activeObj.selectionStart!;
      const selectionEnd = activeObj.selectionEnd!;
      if (selectionStart === selectionEnd) return;
      for (let i = selectionStart; i < selectionEnd; i++) {
        const currentStyle = activeObj.getSelectionStyles(i, i + 1, true)[0] || {};
        const isBold = currentStyle.fontWeight === 'bold';
        activeObj.setSelectionStyles({
          fontWeight: isBold ? 'normal' : 'bold'
        }, i, i + 1);
      }
      activeObj.set('dirty', true);
      const currentText = activeObj.text;
      activeObj.set('text', currentText);
      this.canvas.requestRenderAll();
      setTimeout(() => {
        activeObj.setSelectionStart(selectionStart);
        activeObj.setSelectionEnd(selectionEnd);
        activeObj.enterEditing();
        activeObj.selectWord(selectionStart);
      }, 0);
    }
  }

  toggleItalic() {
    const activeObj = this.canvas.getActiveObject() as fabric.IText;
    if (activeObj && (activeObj.type === 'textbox' || activeObj.type === 'i-text') && activeObj.isEditing) {
      const selectionStart = activeObj.selectionStart!;
      const selectionEnd = activeObj.selectionEnd!;
      if (selectionStart === selectionEnd) return; // hiçbir şey seçili değilse çık
      for (let i = selectionStart; i < selectionEnd; i++) {
        const currentStyle = activeObj.getSelectionStyles(i, i + 1, true)[0] || {};
        const isItalic = currentStyle.fontStyle === 'italic';

        activeObj.setSelectionStyles(
          { fontStyle: isItalic ? 'normal' : 'italic' },
          i,
          i + 1
        );
      }
      activeObj.set('dirty', true);
      const currentText = activeObj.text;
      activeObj.set('text', currentText);
      this.canvas.requestRenderAll();
      setTimeout(() => {
        activeObj.setSelectionStart(selectionStart);
        activeObj.setSelectionEnd(selectionEnd);
        activeObj.enterEditing();
        activeObj.selectWord(selectionStart);
      }, 0);
    }
  }

  toggleUnderline() {
    const activeObj = this.canvas.getActiveObject() as fabric.IText;
    if (activeObj && (activeObj.type === 'textbox' || activeObj.type === 'i-text') && activeObj.isEditing) {
      const selectionStart = activeObj.selectionStart!;
      const selectionEnd = activeObj.selectionEnd!;
      if (selectionStart === selectionEnd) return; // hiçbir şey seçili değilse çık

      for (let i = selectionStart; i < selectionEnd; i++) {
        const currentStyle = activeObj.getSelectionStyles(i, i + 1, true)[0] || {};
        const isUnderlined = currentStyle.underline === true;

        activeObj.setSelectionStyles(
          { underline: !isUnderlined },
          i,
          i + 1
        );
      }
      activeObj.set('dirty', true);
      const currentText = activeObj.text;
      activeObj.set('text', currentText);
      this.canvas.requestRenderAll();
      setTimeout(() => {
        activeObj.setSelectionStart(selectionStart);
        activeObj.setSelectionEnd(selectionEnd);
        activeObj.enterEditing();
        activeObj.selectWord(selectionStart);
      }, 0);
    }
  }


  toggleTextColorSelection(color: string) {
    const activeObj = this.canvas.getActiveObject() as fabric.Textbox;

    if (activeObj && (activeObj.type === 'textbox' || activeObj.type === 'i-text') && activeObj.isEditing) {
      const selectionStart = activeObj.selectionStart!;
      const selectionEnd = activeObj.selectionEnd!;
      if (selectionStart === selectionEnd) return;
      activeObj.setSelectionStyles(
        { fill: color },
        selectionStart,
        selectionEnd
      );
      activeObj.set('dirty', true);
      this.canvas.requestRenderAll();
    }
  }

  toggleHighlightSelection(color: string = '#ffff00') {
    const activeObj = this.canvas.getActiveObject() as fabric.Textbox;
    if (activeObj && (activeObj.type === 'textbox' || activeObj.type === 'i-text') && activeObj.isEditing) {
      const selectionStart = activeObj.selectionStart!;
      const selectionEnd = activeObj.selectionEnd!;
      if (selectionStart === selectionEnd) return;
      const firstCharStyle = activeObj.getSelectionStyles(selectionStart, selectionStart + 1, true)[0] || {};
      const hasHighlight = firstCharStyle.textBackgroundColor;
      const newBackground = hasHighlight ? '' : color;
      activeObj.setSelectionStyles(
        { textBackgroundColor: newBackground },
        selectionStart,
        selectionEnd
      );
      activeObj.set('dirty', true);
      this.canvas.requestRenderAll();
    }
  }

  toggleFontSizeSelection(fontSize: number) {
    const activeObj = this.canvas.getActiveObject() as fabric.Textbox;
    if (activeObj && (activeObj.type === 'textbox' || activeObj.type === 'i-text') && activeObj.isEditing) {
      const selectionStart = activeObj.selectionStart!;
      const selectionEnd = activeObj.selectionEnd!;
      if (selectionStart === selectionEnd) return;
      activeObj.setSelectionStyles(
        { fontSize: fontSize },
        selectionStart,
        selectionEnd
      );
      activeObj.set('dirty', true);
      this.canvas.requestRenderAll();
    }
  }

  alignTextLeft() {
    const activeObj = this.canvas.getActiveObject() as fabric.Textbox;
    if (activeObj && activeObj.type === 'textbox') {
      activeObj.set({ textAlign: 'left' });
      this.canvas.requestRenderAll();
    }
  }

  alignTextCenter() {
    const activeObj = this.canvas.getActiveObject() as fabric.Textbox;
    if (activeObj && activeObj.type === 'textbox') {
      activeObj.set({ textAlign: 'center' });
      this.canvas.requestRenderAll();
    }
  }

  alignTextRight() {
    const activeObj = this.canvas.getActiveObject() as fabric.Textbox;
    if (activeObj && activeObj.type === 'textbox') {
      activeObj.set({ textAlign: 'right' });
      this.canvas.requestRenderAll();
    }
  }

  alignTextJustify() {
    const activeObj = this.canvas.getActiveObject() as fabric.Textbox;
    if (activeObj && activeObj.type === 'textbox') {
      activeObj.set({ textAlign: 'justify' });
      this.canvas.requestRenderAll();
    }
  }

}
