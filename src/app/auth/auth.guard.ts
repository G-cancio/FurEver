import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  
  const logadoLocal = localStorage.getItem('usuarioLogado');
  const logadoSessao = sessionStorage.getItem('usuarioLogado');
  const estaLogado = logadoLocal !== null || logadoSessao !== null;

  const caminhoRota = route.routeConfig?.path;

  if (caminhoRota === 'login') {
    if (estaLogado) {
      router.navigate(['/dashboard']);
      return false;
    }
    return true;
  }

  if (!estaLogado) {
    router.navigate(['/login']);
    return false;
  }

  return true;
};