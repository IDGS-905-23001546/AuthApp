import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'error' | 'info' | 'loading';

export interface Toast {
  id: number;
  type: ToastType;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly toasts = signal<Toast[]>([]);
  private counter = 0;

  show(message: string, type: ToastType = 'info', duration = 3200): void {
    const id = ++this.counter;
    this.toasts.update((items) => [...items, { id, type, message }]);
    if (type !== 'loading' && duration > 0) {
      setTimeout(() => this.remove(id), duration);
    }
  }

  success(message: string, duration = 3200): void {
    this.show(message, 'success', duration);
  }

  error(message: string, duration = 4500): void {
    this.show(message, 'error', duration);
  }

  info(message: string, duration = 2500): void {
    this.show(message, 'info', duration);
  }

  loading(message: string): void {
    this.show(message, 'loading', 0);
  }

  remove(id: number): void {
    this.toasts.update((items) => items.filter((t) => t.id !== id));
  }

  clear(): void {
    this.toasts.set([]);
  }
}
