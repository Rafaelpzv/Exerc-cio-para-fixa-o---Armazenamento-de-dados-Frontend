import { Component, OnInit } from '@angular/core';
import { CommonModule }       from '@angular/common';
import { FormsModule }         from '@angular/forms';
import { Router }              from '@angular/router';
import { AuthService }         from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  email  = '';
  senha  = '';
  erro   = '';
  carregando = false;
  mostrarSenha = false;

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit(): void {
    // Se já há sessão ativa, vai direto para o perfil
    const emailSalvo = this.auth.getEmailSessao();
    if (emailSalvo) {
      this.router.navigate(['/perfil', emailSalvo]);
    }
  }

  entrar(): void {
    this.erro = '';

    // Validações de formulário
    if (!this.email.trim()) {
      this.erro = 'Por favor, informe o e-mail.';
      return;
    }
    if (!this.isEmailValido(this.email)) {
      this.erro = 'Formato de e-mail inválido.';
      return;
    }
    if (!this.senha.trim()) {
      this.erro = 'Por favor, informe a senha.';
      return;
    }

    this.carregando = true;

    // Simula latência de rede
    setTimeout(() => {
      const sucesso = this.auth.login(this.email.trim(), this.senha);
      if (sucesso) {
        this.router.navigate(['/perfil', encodeURIComponent(this.email.trim())]);
      } else {
        this.erro = 'E-mail ou senha incorretos. Tente: admin@exemplo.com / 1234';
        this.carregando = false;
      }
    }, 700);
  }

  private isEmailValido(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
}
