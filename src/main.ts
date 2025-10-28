import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import {provideHttpClient} from '@angular/common/http';
import {importProvidersFrom} from '@angular/core';
import {
  Type,
  LucideAngularModule,
  PencilLine,
  Plus,
  Trash2,
  Image,
  Underline,
  Italic,
  Highlighter,
  Bold,
  ALargeSmall,
  Square,
  Save,
  TextAlignCenter,
  TextAlignEnd,
  ArrowUp,
  TextAlignJustify,
  ArrowDown, TextAlignStart, Eraser,
} from 'lucide-angular';

bootstrapApplication(App, {
  providers: [
    importProvidersFrom(
      LucideAngularModule.pick({
        Type,
        Save,
        PencilLine,
        Plus,
        Eraser,
        Trash2,
        Underline,
        Image,
        Italic,
        Bold,
        Highlighter,
        ALargeSmall,
        Square,
        TextAlignStart,
        TextAlignCenter,
        TextAlignEnd,
        ArrowUp,
        ArrowDown,
        TextAlignJustify
      })
    ),
    provideRouter(routes),
    provideHttpClient(),
  ],
});


