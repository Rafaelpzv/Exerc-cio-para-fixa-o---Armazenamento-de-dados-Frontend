import { Component, OnInit } from '@angular/core';
import { CommonModule }       from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService }            from '../auth.service';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.css']
})
export class PerfilComponent implements OnInit {
  email        = '';
  iniciais     = '';
  horaEntrada  = '';
  visivel      = false;

  constructor(
    private route:  ActivatedRoute,
    private auth:   AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.email = decodeURIComponent(this.route.snapshot.paramMap.get('email') ?? '');

    // Guard já validou, mas reforçamos aqui para exibir corretamente
    if (!this.auth.isSessaoValida(this.email)) {
      this.router.navigate(['/login']);
      return;
    }

    this.iniciais    = this.gerarIniciais(this.email);
    this.horaEntrada = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

    // Anima a entrada do conteúdo
    setTimeout(() => (this.visivel = true), 80);
  }

  sair(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  private gerarIniciais(email: string): string {
    const partes = email.split('@')[0].split(/[._-]/);
    return partes
      .slice(0, 2)
      .map(p => p[0]?.toUpperCase() ?? '')
      .join('');
  }
}
