import {Pipe, PipeTransform} from '@angular/core';

@Pipe({
 name: 'truncateHtml',
})
export class TruncatePipe implements PipeTransform {
  transform(value: string, limit = 200): string {
    if (!value) return '';
    const div = document.createElement('div');
    div.innerHTML = value;
    const text = div.textContent || div.innerText || '';
    if (text.length > limit) {
      return text.substring(0, limit) + '...';
    }
    return text;
  }
}
