import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../services/dashboard.service';
import { DashboardMetrics } from '../../models/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard-container">
      <h1>Dashboard - Análise Mensal</h1>
      
      <div class="metrics-grid" *ngIf="metrics">
        <!-- Card: Receita Total -->
        <div class="metric-card revenue">
          <div class="metric-icon">💰</div>
          <div class="metric-content">
            <h3>Receita Total</h3>
            <p class="metric-value">{{ metrics.totalRevenue | currency:'BRL' }}</p>
          </div>
        </div>

        <!-- Card: Total de Vendas -->
        <div class="metric-card sales">
          <div class="metric-icon">🛒</div>
          <div class="metric-content">
            <h3>Total de Vendas</h3>
            <p class="metric-value">{{ metrics.totalSales }}</p>
          </div>
        </div>

        <!-- Card: Ticket Médio -->
        <div class="metric-card ticket">
          <div class="metric-icon">📊</div>
          <div class="metric-content">
            <h3>Ticket Médio</h3>
            <p class="metric-value">{{ metrics.averageTicket | currency:'BRL' }}</p>
          </div>
        </div>

        <!-- Card: Total de Produtos -->
        <div class="metric-card products">
          <div class="metric-icon">📦</div>
          <div class="metric-content">
            <h3>Total de Produtos</h3>
            <p class="metric-value">{{ metrics.totalProducts }}</p>
          </div>
        </div>

        <!-- Card: Produtos com Baixo Estoque -->
        <div class="metric-card low-stock" [class.alert]="metrics.lowStockProducts > 0">
          <div class="metric-icon">⚠️</div>
          <div class="metric-content">
            <h3>Baixo Estoque</h3>
            <p class="metric-value">{{ metrics.lowStockProducts }}</p>
          </div>
        </div>

        <!-- Card: Categorias -->
        <div class="metric-card categories">
          <div class="metric-icon">🏷️</div>
          <div class="metric-content">
            <h3>Categorias</h3>
            <p class="metric-value">{{ metrics.totalCategories }}</p>
          </div>
        </div>
      </div>

      <!-- Produtos com Baixo Estoque -->
      <div class="section" *ngIf="metrics && metrics.lowStockProductsList.length > 0">
        <h2>⚠️ Produtos com Estoque Baixo</h2>
        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>SKU</th>
                <th>Produto</th>
                <th>Estoque Atual</th>
                <th>Estoque Mínimo</th>
                <th>Categoria</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let product of metrics.lowStockProductsList">
                <td>{{ product.sku }}</td>
                <td>{{ product.name }}</td>
                <td class="stock-critical">{{ product.currentStock }}</td>
                <td>{{ product.minimumStock }}</td>
                <td>{{ product.category?.name || 'Sem categoria' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Vendas Recentes -->
      <div class="section" *ngIf="metrics && metrics.recentSales.length > 0">
        <h2>🛍️ Vendas Recentes</h2>
        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>Número</th>
                <th>Cliente</th>
                <th>Total</th>
                <th>Desconto</th>
                <th>Total Final</th>
                <th>Forma de Pagamento</th>
                <th>Data</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let sale of metrics.recentSales">
                <td>{{ sale.saleNumber }}</td>
                <td>{{ sale.customerName || 'Cliente não informado' }}</td>
                <td>{{ sale.total | currency:'BRL' }}</td>
                <td>{{ sale.discount | currency:'BRL' }}</td>
                <td class="total-highlight">{{ sale.finalTotal | currency:'BRL' }}</td>
                <td>{{ getPaymentMethodLabel(sale.paymentMethod) }}</td>
                <td>{{ sale.createdAt | date:'dd/MM/yyyy HH:mm' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div *ngIf="!metrics" class="loading">
        Carregando dados do dashboard...
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 20px;
      max-width: 1400px;
      margin: 0 auto;
    }

    h1 {
      color: #2c3e50;
      margin-bottom: 30px;
      font-size: 28px;
    }

    h2 {
      color: #34495e;
      margin: 30px 0 20px;
      font-size: 22px;
    }

    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin-bottom: 40px;
    }

    .metric-card {
      background: white;
      border-radius: 12px;
      padding: 20px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      display: flex;
      align-items: center;
      gap: 15px;
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .metric-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }

    .metric-card.alert {
      border: 2px solid #e74c3c;
      background: #ffe5e5;
    }

    .metric-icon {
      font-size: 40px;
      flex-shrink: 0;
    }

    .metric-content {
      flex: 1;
    }

    .metric-content h3 {
      margin: 0 0 8px;
      color: #7f8c8d;
      font-size: 14px;
      font-weight: 500;
      text-transform: uppercase;
    }

    .metric-value {
      margin: 0;
      font-size: 28px;
      font-weight: bold;
      color: #2c3e50;
    }

    .section {
      background: white;
      border-radius: 12px;
      padding: 25px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      margin-bottom: 30px;
    }

    .table-container {
      overflow-x: auto;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 15px;
    }

    thead {
      background: #34495e;
      color: white;
    }

    th, td {
      padding: 12px;
      text-align: left;
      border-bottom: 1px solid #ecf0f1;
    }

    th {
      font-weight: 600;
      font-size: 14px;
      text-transform: uppercase;
    }

    tbody tr:hover {
      background: #f8f9fa;
    }

    .stock-critical {
      color: #e74c3c;
      font-weight: bold;
    }

    .total-highlight {
      color: #27ae60;
      font-weight: bold;
      font-size: 16px;
    }

    .loading {
      text-align: center;
      padding: 40px;
      color: #7f8c8d;
      font-size: 18px;
    }

    @media (max-width: 768px) {
      .metrics-grid {
        grid-template-columns: 1fr;
      }
      
      .dashboard-container {
        padding: 10px;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  metrics: DashboardMetrics | null = null;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.loadMetrics();
  }

  loadMetrics(): void {
    this.dashboardService.getMonthlyMetrics().subscribe({
      next: (data) => {
        this.metrics = data;
      },
      error: (error) => {
        console.error('Erro ao carregar métricas:', error);
      }
    });
  }

  getPaymentMethodLabel(method: string): string {
    const labels: { [key: string]: string } = {
      'DINHEIRO': 'Dinheiro',
      'CARTAO_CREDITO': 'Cartão de Crédito',
      'CARTAO_DEBITO': 'Cartão de Débito',
      'PIX': 'PIX',
      'BOLETO': 'Boleto'
    };
    return labels[method] || method;
  }
}
