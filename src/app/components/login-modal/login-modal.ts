import { Component, EventEmitter, Output, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-login-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './login-modal.html',
  styleUrl: './login-modal.scss'
})
export class LoginModal {
  @Output() close = new EventEmitter<void>();

  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toastService = inject(ToastService);

  protected readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  protected readonly loading = signal(false);
  protected readonly errorMessage = signal('');

  protected get f() {
    return this.form.controls;
  }

  protected onClose(): void {
    if (!this.loading()) {
      this.close.emit();
    }
  }

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');
    this.toastService.loading('Iniciando sesión...');

    this.authService.login(this.form.getRawValue()).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.toastService.clear();
        this.authService.saveSession(response);
        this.onClose();
        this.toastService.success(`Bienvenido, ${response.fullName}`);
        this.router.navigate(['/user']);
      },
      error: (err) => {
        this.loading.set(false);
        this.toastService.clear();
        const message = err.error?.message ?? 'Correo electrónico o contraseña incorrectos.';
        this.errorMessage.set(message);
        this.toastService.error(message);
      }
    });
  }
}
