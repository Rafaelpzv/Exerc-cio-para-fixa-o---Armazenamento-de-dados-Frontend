import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth.service';

export const authGuard: CanActivateFn = (route) => {
  const auth   = inject(AuthService);
  const router = inject(Router);

  const emailRota = route.paramMap.get('email') ?? '';

  if (auth.isSessaoValida(emailRota)) {
    return true;
  }

  // Sessão inválida → redireciona para login
  return router.createUrlTree(['/login']);
};
