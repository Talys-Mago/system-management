# 🚀 Guia Rápido de Início

## Passo a Passo para Executar o Sistema

### 1️⃣ Preparar o Banco de Dados PostgreSQL

```bash
# Iniciar o PostgreSQL (se não estiver rodando)
# Windows:
pg_ctl -D "C:\Program Files\PostgreSQL\15\data" start

# Linux:
sudo service postgresql start

# macOS:
brew services start postgresql

# Criar o banco de dados
createdb -U postgres business_db

# Executar o script de inicialização
psql -U postgres -d business_db -f database/init.sql
```

**Ou via interface gráfica (pgAdmin):**
1. Abra o pgAdmin
2. Crie um novo banco chamado `business_db`
3. Abra o Query Tool
4. Cole o conteúdo do arquivo `database/init.sql`
5. Execute o script

### 2️⃣ Configurar e Executar o Backend (API Java)

```bash
# Navegue até a pasta do backend
cd backend

# Compile o projeto
mvn clean install

# Execute a aplicação
mvn spring-boot:run
```

**Verificação:**
- A API deve estar rodando em: `http://localhost:8080`
- Teste acessando: `http://localhost:8080/api/products`
- Você deve ver uma lista de produtos em JSON

**Troubleshooting:**
- Se o Maven não for encontrado, instale: https://maven.apache.org/download.cgi
- Se o Java 21 não for encontrado, instale: https://www.oracle.com/java/technologies/downloads/#java21

### 3️⃣ Configurar e Executar o Frontend (Angular)

```bash
# Em um novo terminal, navegue até a pasta do frontend
cd frontend

# Instale as dependências (primeira vez apenas)
npm install

# Execute a aplicação
npm start
```

**Verificação:**
- O frontend deve abrir automaticamente em: `http://localhost:4200`
- Você verá o dashboard com as métricas do mês

**Troubleshooting:**
- Se o npm não for encontrado, instale Node.js: https://nodejs.org/
- Se houver erro de porta, mude em `angular.json` na seção "serve"
- Execute `npm install -g @angular/cli` se o Angular CLI não estiver instalado

### 4️⃣ Testar o Sistema

1. **Dashboard**: Acesse http://localhost:4200
   - Visualize as métricas mensais
   - Veja produtos com estoque baixo
   - Confira as vendas recentes

2. **Produtos**: Clique em "Produtos" no menu lateral
   - Adicione um novo produto
   - Edite um produto existente
   - Ajuste o estoque de um produto
   - Busque produtos por nome ou SKU

3. **Teste a API diretamente**:
```bash
# Listar todos os produtos
curl http://localhost:8080/api/products

# Buscar métricas do dashboard
curl http://localhost:8080/api/dashboard/monthly
```

## 📊 Credenciais Padrão

**Banco de Dados PostgreSQL:**
- Host: localhost
- Port: 5432
- Database: business_db
- Username: postgres
- Password: postgres

> ⚠️ **Importante**: Altere as credenciais em produção!

## ✅ Checklist de Verificação

- [ ] PostgreSQL instalado e rodando
- [ ] Banco de dados `business_db` criado
- [ ] Script `init.sql` executado com sucesso
- [ ] Java 21 instalado
- [ ] Maven configurado
- [ ] Backend rodando em http://localhost:8080
- [ ] Node.js e npm instalados
- [ ] Dependências do frontend instaladas (`npm install`)
- [ ] Frontend rodando em http://localhost:4200
- [ ] Dashboard carregando dados corretamente

## 🎯 Primeiros Passos no Sistema

### Criar seu Primeiro Produto

1. Acesse **Produtos** no menu
2. Clique em **"➕ Novo Produto"**
3. Preencha:
   - Nome: "Notebook Dell"
   - SKU: "NOTE-001"
   - Preço de Custo: 2500.00
   - Preço de Venda: 3500.00
   - Estoque Atual: 10
   - Estoque Mínimo: 2
4. Clique em **"Salvar"**

### Ajustar Estoque

1. Na lista de produtos, clique no ícone 📦
2. Selecione o tipo de movimentação (Entrada/Saída)
3. Informe a quantidade
4. Adicione um motivo (opcional)
5. Confirme

### Visualizar Métricas

1. Acesse o **Dashboard**
2. Veja as métricas atualizadas em tempo real
3. Produtos com estoque baixo aparecerão em destaque

## 🆘 Problemas Comuns

### Backend não inicia
```bash
# Verifique se o PostgreSQL está rodando
psql -U postgres -c "SELECT version();"

# Verifique se a porta 8080 está livre
netstat -an | grep 8080

# Verifique os logs do Spring Boot
tail -f backend/logs/spring.log
```

### Frontend não conecta com o Backend
```bash
# Verifique se o backend está respondendo
curl http://localhost:8080/api/products

# Verifique CORS no navegador (F12 -> Console)
```

### Banco de dados não conecta
```bash
# Teste a conexão
psql -U postgres -d business_db -c "SELECT COUNT(*) FROM products;"

# Verifique as configurações em:
# backend/src/main/resources/application.properties
```

## 📞 Precisa de Ajuda?

- Consulte o [README.md](README.md) para documentação completa
- Verifique os logs de erro no terminal
- Confira se todas as portas necessárias estão livres (5432, 8080, 4200)

---

**Pronto! Seu sistema está funcionando! 🎉**
