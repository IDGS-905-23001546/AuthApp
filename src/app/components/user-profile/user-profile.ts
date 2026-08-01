import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';
import { AuthResponse } from '../../models/auth';

@Component({
  selector: 'app-user-profile',
  imports: [],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.scss'
})
export class UserProfile implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toastService = inject(ToastService);

  protected readonly user = signal<AuthResponse | null>(null);
  protected readonly token = signal('');
  protected readonly copied = signal(false);

  ngOnInit(): void {
    const stored = this.authService.getStoredUser();
    if (stored) {
      this.user.set(stored);
      this.token.set(stored.token);
    }

    this.authService.getMe().subscribe({
      next: (me) => {
        this.user.set({ ...me, token: this.authService.getToken() ?? '' });
        this.token.set(this.authService.getToken() ?? '');
      },
      error: () => {
        this.toastService.error('Tu sesión ha expirado. Inicia sesión nuevamente.');
        this.logout();
      }
    });
  }

  protected logout(): void {
    this.toastService.clear();
    this.authService.logout();
    this.toastService.info('Sesión cerrada correctamente.');
    this.router.navigate(['/']);
  }

  protected async copyToken(): Promise<void> {
    if (!this.token()) {
      return;
    }
    await navigator.clipboard.writeText(this.token());
    this.copied.set(true);
    this.toastService.success('Token copiado al portapapeles.');
    setTimeout(() => this.copied.set(false), 2000);
  }
}
