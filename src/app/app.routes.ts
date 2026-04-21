import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { PerfilComponent } from './perfil/perfil.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '',        redirectTo: 'login', pathMatch: 'full' },
  { path: 'login',   component: LoginComponent },
  {
    path: 'perfil/:email',
    component: PerfilComponent,
    canActivate: [authGuard]
  },
  { path: '**',      redirectTo: 'login' }
];
