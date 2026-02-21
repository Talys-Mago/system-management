// src/app/models/category.model.ts
export interface Category {
  id?: number;
  name: string;
  description?: string;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// src/app/models/product.model.ts
export interface Product {
  id?: number;
  name: string;
  description?: string;
  sku: string;
  costPrice: number;
  salePrice: number;
  currentStock: number;
  minimumStock: number;
  category?: Category;
  isActive?: boolean;
  imageUrl?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// src/app/models/sale.model.ts
export interface Sale {
  id?: number;
  saleNumber?: string;
  items: SaleItem[];
  total: number;
  discount: number;
  finalTotal?: number;
  paymentMethod: PaymentMethod;
  customerName?: string;
  notes?: string;
  createdAt?: Date;
}

export interface SaleItem {
  id?: number;
  product: Product;
  quantity: number;
  unitPrice: number;
  subtotal?: number;
}

export enum PaymentMethod {
  DINHEIRO = 'DINHEIRO',
  CARTAO_CREDITO = 'CARTAO_CREDITO',
  CARTAO_DEBITO = 'CARTAO_DEBITO',
  PIX = 'PIX',
  BOLETO = 'BOLETO'
}

// src/app/models/stock-movement.model.ts
export interface StockMovement {
  id?: number;
  product: Product;
  type: MovementType;
  quantity: number;
  previousStock?: number;
  newStock?: number;
  reason?: string;
  createdAt?: Date;
}

export enum MovementType {
  ENTRADA = 'ENTRADA',
  SAIDA = 'SAIDA',
  AJUSTE = 'AJUSTE',
  VENDA = 'VENDA',
  DEVOLUCAO = 'DEVOLUCAO'
}

// src/app/models/dashboard.model.ts
export interface DashboardMetrics {
  totalRevenue: number;
  totalSales: number;
  averageTicket: number;
  totalProducts: number;
  lowStockProducts: number;
  totalCategories: number;
  lowStockProductsList: Product[];
  recentSales: Sale[];
}
