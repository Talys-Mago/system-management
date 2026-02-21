import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/models';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="product-list-container">
      <div class="header">
        <h1>Gerenciamento de Produtos</h1>
        <button class="btn-primary" (click)="showForm = true">➕ Novo Produto</button>
      </div>

      <!-- Busca -->
      <div class="search-box">
        <input 
          type="text" 
          [(ngModel)]="searchTerm" 
          (input)="onSearch()"
          placeholder="🔍 Buscar por nome ou SKU..."
          class="search-input"
        >
      </div>

      <!-- Filtros rápidos -->
      <div class="filters">
        <button 
          [class.active]="currentFilter === 'all'" 
          (click)="filterProducts('all')"
          class="filter-btn">
          Todos ({{ products.length }})
        </button>
        <button 
          [class.active]="currentFilter === 'active'" 
          (click)="filterProducts('active')"
          class="filter-btn">
          Ativos
        </button>
        <button 
          [class.active]="currentFilter === 'lowStock'" 
          (click)="filterProducts('lowStock')"
          class="filter-btn alert">
          ⚠️ Estoque Baixo
        </button>
      </div>

      <!-- Tabela de Produtos -->
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>SKU</th>
              <th>Nome</th>
              <th>Categoria</th>
              <th>Preço Custo</th>
              <th>Preço Venda</th>
              <th>Estoque</th>
              <th>Margem</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let product of filteredProducts" 
                [class.low-stock]="product.currentStock <= product.minimumStock">
              <td><strong>{{ product.sku }}</strong></td>
              <td>{{ product.name }}</td>
              <td>{{ product.category?.name || '-' }}</td>
              <td>{{ product.costPrice | currency:'BRL' }}</td>
              <td>{{ product.salePrice | currency:'BRL' }}</td>
              <td>
                <span [class.stock-alert]="product.currentStock <= product.minimumStock">
                  {{ product.currentStock }}
                </span>
                / {{ product.minimumStock }}
              </td>
              <td>{{ calculateMargin(product) }}%</td>
              <td>
                <span [class]="product.isActive ? 'badge-active' : 'badge-inactive'">
                  {{ product.isActive ? 'Ativo' : 'Inativo' }}
                </span>
              </td>
              <td class="actions">
                <button class="btn-edit" (click)="editProduct(product)" title="Editar">✏️</button>
                <button class="btn-stock" (click)="adjustStock(product)" title="Ajustar Estoque">📦</button>
                <button class="btn-delete" (click)="deleteProduct(product)" title="Desativar">🗑️</button>
              </td>
            </tr>
          </tbody>
        </table>

        <div *ngIf="filteredProducts.length === 0" class="no-data">
          Nenhum produto encontrado
        </div>
      </div>

      <!-- Modal de Formulário -->
      <div class="modal" *ngIf="showForm" (click)="showForm = false">
        <div class="modal-content" (click)="$event.stopPropagation()">
          <h2>{{ selectedProduct?.id ? 'Editar' : 'Novo' }} Produto</h2>
          <form (ngSubmit)="saveProduct()">
            <div class="form-group">
              <label>Nome *</label>
              <input type="text" [(ngModel)]="selectedProduct!.name" name="name" required>
            </div>

            <div class="form-group">
              <label>SKU *</label>
              <input type="text" [(ngModel)]="selectedProduct!.sku" name="sku" required>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label>Preço de Custo *</label>
                <input type="number" [(ngModel)]="selectedProduct!.costPrice" name="costPrice" step="0.01" required>
              </div>

              <div class="form-group">
                <label>Preço de Venda *</label>
                <input type="number" [(ngModel)]="selectedProduct!.salePrice" name="salePrice" step="0.01" required>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label>Estoque Atual</label>
                <input type="number" [(ngModel)]="selectedProduct!.currentStock" name="currentStock">
              </div>

              <div class="form-group">
                <label>Estoque Mínimo</label>
                <input type="number" [(ngModel)]="selectedProduct!.minimumStock" name="minimumStock">
              </div>
            </div>

            <div class="form-group">
              <label>Descrição</label>
              <textarea [(ngModel)]="selectedProduct!.description" name="description" rows="3"></textarea>
            </div>

            <div class="form-actions">
              <button type="button" class="btn-secondary" (click)="showForm = false">Cancelar</button>
              <button type="submit" class="btn-primary">Salvar</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Modal de Ajuste de Estoque -->
      <div class="modal" *ngIf="showStockModal" (click)="showStockModal = false">
        <div class="modal-content" (click)="$event.stopPropagation()">
          <h2>Ajustar Estoque: {{ selectedProduct?.name }}</h2>
          <p>Estoque Atual: <strong>{{ selectedProduct?.currentStock }}</strong></p>
          
          <form (ngSubmit)="saveStockAdjustment()">
            <div class="form-group">
              <label>Tipo de Movimentação</label>
              <select [(ngModel)]="stockAdjustment.type" name="type" required>
                <option value="ENTRADA">Entrada</option>
                <option value="SAIDA">Saída</option>
                <option value="AJUSTE">Ajuste</option>
                <option value="DEVOLUCAO">Devolução</option>
              </select>
            </div>

            <div class="form-group">
              <label>Quantidade</label>
              <input type="number" [(ngModel)]="stockAdjustment.quantity" name="quantity" required>
            </div>

            <div class="form-group">
              <label>Motivo</label>
              <textarea [(ngModel)]="stockAdjustment.reason" name="reason" rows="2"></textarea>
            </div>

            <div class="form-actions">
              <button type="button" class="btn-secondary" (click)="showStockModal = false">Cancelar</button>
              <button type="submit" class="btn-primary">Confirmar</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .product-list-container {
      padding: 20px;
      max-width: 1600px;
      margin: 0 auto;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
    }

    h1 {
      color: #2c3e50;
      margin: 0;
    }

    .search-box {
      margin-bottom: 20px;
    }

    .search-input {
      width: 100%;
      padding: 12px 20px;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 16px;
      transition: border-color 0.3s;
    }

    .search-input:focus {
      outline: none;
      border-color: #3498db;
    }

    .filters {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
    }

    .filter-btn {
      padding: 10px 20px;
      border: 2px solid #e0e0e0;
      background: white;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.3s;
    }

    .filter-btn:hover {
      background: #f8f9fa;
    }

    .filter-btn.active {
      background: #3498db;
      color: white;
      border-color: #3498db;
    }

    .filter-btn.alert.active {
      background: #e74c3c;
      border-color: #e74c3c;
    }

    .table-container {
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      overflow-x: auto;
    }

    table {
      width: 100%;
      border-collapse: collapse;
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

    tbody tr:hover {
      background: #f8f9fa;
    }

    tbody tr.low-stock {
      background: #ffe5e5;
    }

    .stock-alert {
      color: #e74c3c;
      font-weight: bold;
    }

    .badge-active {
      background: #27ae60;
      color: white;
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: bold;
    }

    .badge-inactive {
      background: #95a5a6;
      color: white;
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: bold;
    }

    .actions {
      display: flex;
      gap: 8px;
    }

    .actions button {
      padding: 6px 10px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 16px;
      transition: transform 0.2s;
    }

    .actions button:hover {
      transform: scale(1.1);
    }

    .btn-edit {
      background: #3498db;
    }

    .btn-stock {
      background: #f39c12;
    }

    .btn-delete {
      background: #e74c3c;
    }

    .btn-primary {
      background: #3498db;
      color: white;
      padding: 12px 24px;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-size: 16px;
      font-weight: 600;
      transition: background 0.3s;
    }

    .btn-primary:hover {
      background: #2980b9;
    }

    .btn-secondary {
      background: #95a5a6;
      color: white;
      padding: 12px 24px;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-size: 16px;
    }

    .modal {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0,0,0,0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
    }

    .modal-content {
      background: white;
      padding: 30px;
      border-radius: 12px;
      width: 90%;
      max-width: 600px;
      max-height: 90vh;
      overflow-y: auto;
    }

    .form-group {
      margin-bottom: 20px;
    }

    .form-group label {
      display: block;
      margin-bottom: 8px;
      color: #2c3e50;
      font-weight: 500;
    }

    .form-group input,
    .form-group select,
    .form-group textarea {
      width: 100%;
      padding: 10px;
      border: 2px solid #e0e0e0;
      border-radius: 6px;
      font-size: 14px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 15px;
    }

    .form-actions {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
      margin-top: 20px;
    }

    .no-data {
      text-align: center;
      padding: 40px;
      color: #7f8c8d;
    }

    @media (max-width: 768px) {
      .form-row {
        grid-template-columns: 1fr;
      }

      .header {
        flex-direction: column;
        gap: 15px;
      }

      .filters {
        flex-wrap: wrap;
      }
    }
  `]
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  searchTerm = '';
  currentFilter = 'all';
  showForm = false;
  showStockModal = false;
  selectedProduct: Product | null = null;
  stockAdjustment = {
    type: 'ENTRADA',
    quantity: 0,
    reason: ''
  };

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.filterProducts(this.currentFilter);
      },
      error: (error) => console.error('Erro ao carregar produtos:', error)
    });
  }

  filterProducts(filter: string): void {
    this.currentFilter = filter;
    
    switch (filter) {
      case 'active':
        this.filteredProducts = this.products.filter(p => p.isActive);
        break;
      case 'lowStock':
        this.filteredProducts = this.products.filter(p => 
          p.currentStock <= p.minimumStock && p.isActive
        );
        break;
      default:
        this.filteredProducts = [...this.products];
    }
  }

  onSearch(): void {
    if (!this.searchTerm.trim()) {
      this.filterProducts(this.currentFilter);
      return;
    }

    this.productService.searchProducts(this.searchTerm).subscribe({
      next: (data) => {
        this.filteredProducts = data;
      },
      error: (error) => console.error('Erro na busca:', error)
    });
  }

  editProduct(product: Product): void {
    this.selectedProduct = { ...product };
    this.showForm = true;
  }

  deleteProduct(product: Product): void {
    if (confirm(`Desativar o produto ${product.name}?`)) {
      this.productService.deleteProduct(product.id!).subscribe({
        next: () => {
          alert('Produto desativado com sucesso!');
          this.loadProducts();
        },
        error: (error) => console.error('Erro ao desativar produto:', error)
      });
    }
  }

  saveProduct(): void {
    if (!this.selectedProduct) return;

    const operation = this.selectedProduct.id
      ? this.productService.updateProduct(this.selectedProduct.id, this.selectedProduct)
      : this.productService.createProduct(this.selectedProduct);

    operation.subscribe({
      next: () => {
        alert('Produto salvo com sucesso!');
        this.showForm = false;
        this.loadProducts();
      },
      error: (error) => {
        console.error('Erro ao salvar produto:', error);
        alert('Erro ao salvar produto. Verifique os dados.');
      }
    });
  }

  adjustStock(product: Product): void {
    this.selectedProduct = product;
    this.stockAdjustment = {
      type: 'ENTRADA',
      quantity: 0,
      reason: ''
    };
    this.showStockModal = true;
  }

  saveStockAdjustment(): void {
    if (!this.selectedProduct) return;

    this.productService.adjustStock(
      this.selectedProduct.id!,
      this.stockAdjustment.quantity,
      this.stockAdjustment.type,
      this.stockAdjustment.reason
    ).subscribe({
      next: () => {
        alert('Estoque ajustado com sucesso!');
        this.showStockModal = false;
        this.loadProducts();
      },
      error: (error) => {
        console.error('Erro ao ajustar estoque:', error);
        alert('Erro ao ajustar estoque.');
      }
    });
  }

  calculateMargin(product: Product): number {
    if (!product.costPrice || product.costPrice === 0) return 0;
    return Number((((product.salePrice - product.costPrice) / product.costPrice) * 100).toFixed(2));
  }
}
