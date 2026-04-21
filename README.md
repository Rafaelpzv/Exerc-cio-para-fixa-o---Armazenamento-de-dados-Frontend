# Angular Login — Sistema de Autenticação Simulada

Aplicação Angular 17 (standalone components) com tela de **Login**, tela de **Perfil** e **guard de rota**.

---

## 🚀 Como executar

### Pré-requisitos
- **Node.js** ≥ 18  
- **Angular CLI** ≥ 17 — instale globalmente se necessário:

```bash
npm install -g @angular/cli
```

### Passos

```bash
# 1. Instale as dependências
npm install

# 2. Inicie o servidor de desenvolvimento
ng serve

# 3. Abra no navegador
# http://localhost:4200
```

---

## 🔐 Credenciais de teste

| Campo  | Valor              |
|--------|--------------------|
| E-mail | admin@exemplo.com  |
| Senha  | 1234               |

---

## 📁 Estrutura do projeto

```
src/
└── app/
    ├── app.component.ts          — Componente raiz (router outlet)
    ├── app.config.ts             — Configuração standalone + provideRouter
    ├── app.routes.ts             — Definição de rotas
    ├── auth.service.ts           — Serviço de autenticação (sessionStorage)
    ├── guards/
    │   └── auth.guard.ts         — CanActivateFn — protege /perfil/:email
    ├── login/
    │   ├── login.component.ts
    │   ├── login.component.html
    │   └── login.component.css
    └── perfil/
        ├── perfil.component.ts
        ├── perfil.component.html
        └── perfil.component.css
```

---

## 🗺️ Rotas

| Rota               | Componente | Guard       | Descrição                       |
|--------------------|------------|-------------|---------------------------------|
| `/`                | —          | —           | Redireciona para `/login`       |
| `/login`           | Login      | —           | Formulário de autenticação      |
| `/perfil/:email`   | Perfil     | `authGuard` | Perfil do usuário autenticado   |
| `**`               | —          | —           | Redireciona para `/login`       |

---

## 🧠 Conceitos demonstrados

| Recurso Angular               | Onde é usado                     |
|-------------------------------|----------------------------------|
| Standalone Components (v17)   | Todos os componentes             |
| `provideRouter` + `Routes`    | `app.config.ts` / `app.routes.ts`|
| `CanActivateFn` (guard)       | `guards/auth.guard.ts`           |
| `ActivatedRoute` (parâmetros) | `perfil.component.ts`            |
| `FormsModule` + `ngModel`     | `login.component.ts`             |
| `SessionStorage`              | `auth.service.ts`                |
| `*ngIf` / `[class]` binding   | Templates de login e perfil      |

---

## 🔄 Fluxo de autenticação

```
[Login] ──(credenciais válidas)──► sessionStorage.setItem('auth_email', email)
                                        │
                                        ▼
                              router.navigate(['/perfil/:email'])
                                        │
                                        ▼
                                  [AuthGuard]
                             isSessaoValida(emailRota)?
                                   /        \
                                Sim          Não
                                 │            │
                                 ▼            ▼
                            [Perfil]       [Login]

[Logout] ──► sessionStorage.removeItem('auth_email')
         ──► router.navigate(['/login'])
```
