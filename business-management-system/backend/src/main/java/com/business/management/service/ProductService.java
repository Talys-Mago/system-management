package com.business.management.service;

import com.business.management.model.Product;
import com.business.management.model.StockMovement;
import com.business.management.repository.ProductRepository;
import com.business.management.repository.StockMovementRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ProductService {
    
    private final ProductRepository productRepository;
    private final StockMovementRepository stockMovementRepository;
    
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }
    
    public List<Product> getActiveProducts() {
        return productRepository.findByIsActiveTrue();
    }
    
    public Optional<Product> getProductById(Long id) {
        return productRepository.findById(id);
    }
    
    public Optional<Product> getProductBySku(String sku) {
        return productRepository.findBySku(sku);
    }
    
    public List<Product> getProductsByCategory(Long categoryId) {
        return productRepository.findByCategoryId(categoryId);
    }
    
    public List<Product> searchProducts(String search) {
        return productRepository.searchProducts(search);
    }
    
    public List<Product> getLowStockProducts() {
        return productRepository.findLowStockProducts();
    }
    
    @Transactional
    public Product createProduct(Product product) {
        if (productRepository.findBySku(product.getSku()).isPresent()) {
            throw new RuntimeException("SKU já existe: " + product.getSku());
        }
        return productRepository.save(product);
    }
    
    @Transactional
    public Product updateProduct(Long id, Product productDetails) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Produto não encontrado: " + id));
        
        // Verifica se o SKU já existe em outro produto
        Optional<Product> existingProduct = productRepository.findBySku(productDetails.getSku());
        if (existingProduct.isPresent() && !existingProduct.get().getId().equals(id)) {
            throw new RuntimeException("SKU já existe: " + productDetails.getSku());
        }
        
        product.setName(productDetails.getName());
        product.setDescription(productDetails.getDescription());
        product.setSku(productDetails.getSku());
        product.setCostPrice(productDetails.getCostPrice());
        product.setSalePrice(productDetails.getSalePrice());
        product.setMinimumStock(productDetails.getMinimumStock());
        product.setCategory(productDetails.getCategory());
        product.setIsActive(productDetails.getIsActive());
        product.setImageUrl(productDetails.getImageUrl());
        
        return productRepository.save(product);
    }
    
    @Transactional
    public void deleteProduct(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Produto não encontrado: " + id));
        product.setIsActive(false);
        productRepository.save(product);
    }
    
    @Transactional
    public Product adjustStock(Long productId, Integer quantity, StockMovement.MovementType type, String reason) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Produto não encontrado: " + productId));
        
        Integer previousStock = product.getCurrentStock();
        Integer newStock;
        
        switch (type) {
            case ENTRADA, DEVOLUCAO -> newStock = previousStock + quantity;
            case SAIDA, VENDA -> {
                if (previousStock < quantity) {
                    throw new RuntimeException("Estoque insuficiente. Disponível: " + previousStock);
                }
                newStock = previousStock - quantity;
            }
            case AJUSTE -> newStock = quantity;
            default -> throw new RuntimeException("Tipo de movimentação inválido");
        }
        
        product.setCurrentStock(newStock);
        Product savedProduct = productRepository.save(product);
        
        // Registra a movimentação
        StockMovement movement = new StockMovement();
        movement.setProduct(product);
        movement.setType(type);
        movement.setQuantity(quantity);
        movement.setPreviousStock(previousStock);
        movement.setNewStock(newStock);
        movement.setReason(reason);
        stockMovementRepository.save(movement);
        
        return savedProduct;
    }
    
    public long getTotalProductCount() {
        return productRepository.countByIsActiveTrue();
    }
    
    public long getLowStockCount() {
        return productRepository.countLowStockProducts();
    }
}
