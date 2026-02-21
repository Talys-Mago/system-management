import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-container">
      <nav class="sidebar">
        <div class="logo">
          <h2>📊 Business Manager</h2>
        </div>
        <ul class="nav-menu">
          <li>
            <a routerLink="/dashboard" routerLinkActive="active">
              <span class="icon">📈</span>
              <span>Dashboard</span>
            </a>
          </li>
          <li>
            <a routerLink="/products" routerLinkActive="active">
              <span class="icon">📦</span>
              <span>Produtos</span>
            </a>
          </li>
          <li>
            <a routerLink="/categories" routerLinkActive="active">
              <span class="icon">🏷️</span>
              <span>Categorias</span>
            </a>
          </li>
          <li>
            <a routerLink="/sales" routerLinkActive="active">
              <span class="icon">🛒</span>
              <span>Vendas</span>
            </a>
          </li>
        </ul>
      </nav>
      
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .app-container {
      display: flex;
      height: 100vh;
      background: #f5f6fa;
    }

    .sidebar {
      width: 260px;
      background: linear-gradient(180deg, #2c3e50 0%, #34495e 100%);
      color: white;
      padding: 20px;
      box-shadow: 2px 0 10px rgba(0,0,0,0.1);
    }

    .logo {
      padding: 20px 0;
      text-align: center;
      border-bottom: 1px solid rgba(255,255,255,0.1);
      margin-bottom: 30px;
    }

    .logo h2 {
      margin: 0;
      font-size: 22px;
      font-weight: 600;
    }

    .nav-menu {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .nav-menu li {
      margin-bottom: 8px;
    }

    .nav-menu a {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px 16px;
      color: rgba(255,255,255,0.8);
      text-decoration: none;
      border-radius: 8px;
      transition: all 0.3s;
      font-size: 16px;
    }

    .nav-menu a:hover {
      background: rgba(255,255,255,0.1);
      color: white;
      transform: translateX(4px);
    }

    .nav-menu a.active {
      background: #3498db;
      color: white;
      font-weight: 600;
    }

    .icon {
      font-size: 20px;
      width: 24px;
      text-align: center;
    }

    .main-content {
      flex: 1;
      overflow-y: auto;
      background: #f5f6fa;
    }

    @media (max-width: 768px) {
      .app-container {
        flex-direction: column;
      }

      .sidebar {
        width: 100%;
        padding: 10px;
      }

      .nav-menu {
        display: flex;
        overflow-x: auto;
      }

      .nav-menu li {
        margin-bottom: 0;
        margin-right: 8px;
      }

      .nav-menu a span:not(.icon) {
        display: none;
      }
    }
  `]
})
export class AppComponent {
  title = 'Business Management System';
}
