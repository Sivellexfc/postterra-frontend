import { Pipe, PipeTransform } from '@angular/core';

export interface StyledText {
  text: string;
  color: string;
  backgroundColor: string;
  fontStyle: string;
}

@Pipe({
  name: 'textWrapper',
  standalone: true
})
export class TextWrapperPipe implements PipeTransform {
  transform(styledTexts: StyledText[], maxCharsPerLine: number = 70): StyledText[][] {
    const lines: StyledText[][] = [];
    let currentLine: StyledText[] = [];
    let currentLineLength = 0;

    styledTexts.forEach(styledText => {
      const words = styledText.text.split(' ');

      words.forEach((word, index) => {
        const wordWithSpace = index < words.length - 1 ? word + ' ' : word;
        const wordLength = wordWithSpace.length;

        if (currentLineLength + wordLength <= maxCharsPerLine) {
          currentLine.push({
            ...styledText,
            text: wordWithSpace
          });
          currentLineLength += wordLength;
        } else {
          if (currentLine.length > 0) {
            lines.push(currentLine);
          }
          currentLine = [{
            ...styledText,
            text: wordWithSpace
          }];
          currentLineLength = wordLength;
        }
      });
    });

    if (currentLine.length > 0) {
      lines.push(currentLine);
    }

    return lines;
  }
}
