import { Component, EventEmitter, Output, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-register-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './register-modal.html',
  styleUrl: './register-modal.scss'
})
export class RegisterModal {
  @Output() close = new EventEmitter<void>();

  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly toastService = inject(ToastService);

  protected readonly form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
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
    this.toastService.loading('Creando tu cuenta...');

    this.authService.register(this.form.getRawValue()).subscribe({
      next: () => {
        this.loading.set(false);
        this.onClose();
        this.toastService.clear();
        this.toastService.success('¡Cuenta creada exitosamente! Ya puedes iniciar sesión.', 4000);
      },
      error: (err) => {
        this.loading.set(false);
        this.toastService.clear();
        const message = err.error?.message ?? 'Ocurrió un error al crear la cuenta.';
        this.errorMessage.set(message);
        this.toastService.error(message);
      }
    });
  }
}
