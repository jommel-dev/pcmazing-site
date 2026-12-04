import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AdminPageTitleService {
  readonly title = signal('Admin');

  setTitle(title: string): void {
    this.title.set(title.trim() || 'Admin');
  }
}
