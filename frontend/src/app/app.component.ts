import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <header class="app-header">
      <div class="container">
        <div class="header-inner">
          <div class="brand">
            <span class="brand-icon">✅</span>
            <span class="brand-name">Gerenciador de Tarefas</span>
          </div>
        </div>
      </div>
    </header>
    <main class="app-main">
      <router-outlet />
    </main>
  `,
  styles: [`
    .app-header {
      background: #fff;
      border-bottom: 1px solid var(--border);
      box-shadow: var(--shadow-sm);
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .header-inner {
      display: flex;
      align-items: center;
      height: 60px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: .6rem;
    }
    .brand-icon { font-size: 1.4rem; }
    .brand-name {
      font-size: 1.1rem;
      font-weight: 700;
      color: var(--primary);
      letter-spacing: -.02em;
    }
    .app-main {
      padding: 2rem 0;
      min-height: calc(100vh - 60px);
    }
  `]
})
export class AppComponent {}
