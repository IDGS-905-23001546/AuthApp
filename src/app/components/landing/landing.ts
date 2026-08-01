import { Component, signal } from '@angular/core';
import { RegisterModal } from '../register-modal/register-modal';
import { LoginModal } from '../login-modal/login-modal';

@Component({
  selector: 'app-landing',
  imports: [RegisterModal, LoginModal],
  templateUrl: './landing.html',
  styleUrl: './landing.scss'
})
export class Landing {
  protected readonly showRegister = signal(false);
  protected readonly showLogin = signal(false);
}
