import { Injectable } from "@angular/core";

const STORAGE_KEY = "auth_email";

const VALID_EMAIL = "admin@exemplo.com";
const VALID_PASSWORD = "1234";

@Injectable({ providedIn: "root" })
export class AuthService {
  login(email: string, senha: string): boolean {
    if (email === VALID_EMAIL && senha === VALID_PASSWORD) {
      sessionStorage.setItem(STORAGE_KEY, email);
      return true;
    }
    return false;
  }

  logout(): void {
    sessionStorage.removeItem(STORAGE_KEY);
  }

  getEmailSessao(): string | null {
    return sessionStorage.getItem(STORAGE_KEY);
  }

  isSessaoValida(emailRota: string): boolean {
    const stored = this.getEmailSessao();
    return stored !== null && stored === decodeURIComponent(emailRota);
  }
}
