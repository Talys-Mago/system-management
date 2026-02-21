# 📊 Sistema de Gerenciamento de Pequeno Negócio

Sistema completo de gerenciamento empresarial desenvolvido com Angular 17, Java 21 (Spring Boot 3) e PostgreSQL.

## 🚀 Funcionalidades

### ✅ Dashboard Analítico
- **Métricas Mensais**: Receita total, número de vendas, ticket médio
- **Indicadores de Estoque**: Total de produtos, alertas de estoque baixo
- **Visão Geral**: Categorias ativas e vendas recentes
- **Alertas Visuais**: Produtos com estoque crítico destacados

### 📦 Gestão de Produtos
- **CRUD Completo**: Criar, visualizar, editar e desativar produtos
- **Controle de Estoque**: Ajustes de entrada, saída e inventário
- **Gestão de Preços**: Preço de custo e venda com cálculo automático de margem
- **Busca Inteligente**: Por nome ou SKU
- **Filtros**: Produtos ativos, inativos e com estoque baixo
- **Alertas**: Notificações visuais para produtos com estoque mínimo
- **Categorização**: Organização por categorias

### 🏷️ Gestão de Categorias
- Criação e edição de categorias
- Organização hierárquica de produtos
- Ativação/desativação de categorias

### 🛒 Sistema de Vendas
- Registro completo de vendas
- Múltiplos itens por venda
- Cálculo automático de totais e descontos
- Histórico de vendas com filtros por data
- Métodos de pagamento: Dinheiro, Cartão, PIX, Boleto
- Redução automática de estoque

### 📈 Controle de Estoque
- Histórico completo de movimentações
- Tipos de movimentação: Entrada, Saída, Ajuste, Venda, Devolução
- Rastreabilidade total com data/hora
- Motivos e observações para cada movimentação

## 🛠️ Tecnologias Utilizadas

### Backend
- **Java 21** - Versão LTS mais recente
- **Spring Boot 3.2.2** - Framework principal
- **Spring Data JPA** - Persistência de dados
- **PostgreSQL** - Banco de dados relacional
- **Lombok** - Redução de código boilerplate
- **Maven** - Gerenciamento de dependências

### Frontend
- **Angular 17** - Framework JavaScript
- **TypeScript 5.3** - Linguagem tipada
- **Standalone Components** - Arquitetura modular moderna
- **RxJS** - Programação reativa
- **HttpClient** - Comunicação com API REST

### Banco de Dados
- **PostgreSQL 15+** - Sistema de gerenciamento de banco de dados
- **Views materializadas** - Para relatórios otimizados
- **Triggers** - Atualização automática de timestamps
- **Índices** - Performance otimizada

## 📋 Pré-requisitos

- **Java JDK 21** ou superior
- **Node.js 18+** e npm
- **PostgreSQL 15+**
- **Maven 3.8+**
- **Angular CLI 17+**

## 🔧 Instalação e Configuração

### 1. Configuração do Banco de Dados

```bash
# Acesse o PostgreSQL
psql -U postgres

# Execute o script de inicialização
\i database/init.sql
```

Ou manualmente:
```bash
# Criar banco de dados
createdb -U postgres business_db

# Executar script
psql -U postgres -d business_db -f database/init.sql
```

### 2. Configuração do Backend

```bash
cd backend

# Compilar o projeto
mvn clean install

# Executar a aplicação
mvn spring-boot:run
```

A API estará disponível em: `http://localhost:8080/api`

### 3. Configuração do Frontend

```bash
cd frontend

# Instalar dependências
npm install

# Executar em modo de desenvolvimento
npm start
```

A aplicação estará disponível em: `http://localhost:4200`

## 📁 Estrutura do Projeto

```
business-management-system/
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/com/business/management/
│   │       │   ├── model/          # Entidades JPA
│   │       │   ├── repository/     # Repositórios
│   │       │   ├── service/        # Lógica de negócio
│   │       │   ├── controller/     # Endpoints REST
│   │       │   └── dto/            # Data Transfer Objects
│   │       └── resources/
│   │           └── application.properties
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/         # Componentes Angular
│   │   │   ├── services/           # Serviços HTTP
│   │   │   ├── models/             # Interfaces TypeScript
│   │   │   ├── app.component.ts
│   │   │   ├── app.routes.ts
│   │   │   └── app.config.ts
│   │   ├── styles.css
│   │   └── index.html
│   ├── angular.json
│   └── package.json
│
└── database/
    └── init.sql                    # Script de inicialização
```

## 🔌 Endpoints da API

### Dashboard
- `GET /api/dashboard/monthly` - Métricas do mês atual
- `GET /api/dashboard/metrics?startDate={date}&endDate={date}` - Métricas por período

### Produtos
- `GET /api/products` - Listar todos os produtos
- `GET /api/products/active` - Listar produtos ativos
- `GET /api/products/{id}` - Buscar produto por ID
- `GET /api/products/sku/{sku}` - Buscar produto por SKU
- `GET /api/products/low-stock` - Produtos com estoque baixo
- `GET /api/products/search?query={text}` - Buscar produtos
- `POST /api/products` - Criar novo produto
- `PUT /api/products/{id}` - Atualizar produto
- `DELETE /api/products/{id}` - Desativar produto
- `POST /api/products/{id}/stock` - Ajustar estoque

### Categorias
- `GET /api/categories` - Listar todas as categorias
- `GET /api/categories/active` - Listar categorias ativas
- `GET /api/categories/{id}` - Buscar categoria por ID
- `POST /api/categories` - Criar nova categoria
- `PUT /api/categories/{id}` - Atualizar categoria
- `DELETE /api/categories/{id}` - Desativar categoria

### Vendas
- `GET /api/sales` - Listar todas as vendas
- `GET /api/sales/{id}` - Buscar venda por ID
- `GET /api/sales/recent` - Vendas recentes
- `GET /api/sales/date-range?startDate={date}&endDate={date}` - Vendas por período
- `POST /api/sales` - Criar nova venda

## 📊 Modelo de Dados

### Principais Entidades

**Product** (Produto)
- id, name, description, sku
- costPrice, salePrice
- currentStock, minimumStock
- category, isActive, imageUrl

**Category** (Categoria)
- id, name, description
- isActive

**Sale** (Venda)
- id, saleNumber, items
- total, discount, finalTotal
- paymentMethod, customerName, notes

**StockMovement** (Movimentação de Estoque)
- id, product, type
- quantity, previousStock, newStock
- reason, createdAt

## 🎨 Recursos Visuais

- **Design Responsivo**: Funciona em desktop, tablet e mobile
- **Tema Moderno**: Interface limpa e profissional
- **Alertas Visuais**: Indicadores coloridos para status e alertas
- **Ícones Intuitivos**: Navegação facilitada com emojis
- **Animações Suaves**: Transições e hover effects
- **Dark Sidebar**: Menu lateral com gradiente

## 🔐 Melhorias Futuras Sugeridas

### Segurança
- [ ] Autenticação JWT
- [ ] Controle de acesso (RBAC)
- [ ] Logs de auditoria
- [ ] Criptografia de dados sensíveis

### Funcionalidades
- [ ] Relatórios em PDF/Excel
- [ ] Gráficos e dashboards avançados
- [ ] Sistema de alertas por e-mail
- [ ] Gestão de fornecedores
- [ ] Controle de pedidos
- [ ] Integração com nota fiscal eletrônica
- [ ] App mobile nativo
- [ ] Sistema de backup automático

### Performance
- [ ] Cache com Redis
- [ ] Paginação de resultados
- [ ] Lazy loading de imagens
- [ ] Compressão de assets
- [ ] CDN para recursos estáticos

## 🧪 Testes

### Backend
```bash
cd backend
mvn test
```

### Frontend
```bash
cd frontend
npm test
```

## 📝 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

## 👥 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para:
1. Fazer fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abrir um Pull Request

## 📞 Suporte

Para dúvidas ou problemas, abra uma issue no repositório do projeto.

## 🎯 Status do Projeto

✅ **Funcional** - Sistema pronto para uso em produção com as funcionalidades essenciais implementadas.

---

**Desenvolvido com ❤️ usando Java 21, Angular 17 e PostgreSQL**
