package com.haratres.fitassignmentq2.question2.service;

import com.haratres.fitassignmentq2.question2.dto.ProductRequest;
import com.haratres.fitassignmentq2.question2.dto.ProductResponse;
import com.haratres.fitassignmentq2.question2.model.Product;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

@Service
public class ProductService {

    private final List<Product> products = new ArrayList<>();

    public ProductResponse addProduct(ProductRequest request) {
        boolean productAlreadyExists = products.stream()
                .anyMatch(product -> product.getName().equalsIgnoreCase(request.getName()));

        if (productAlreadyExists) {
            throw new IllegalArgumentException("Bu ürün zaten kayıtlı: " + request.getName());
        }

        Product product = new Product(
                request.getName(),
                request.getPrice(),
                request.getStock(),
                request.getRating()
        );

        products.add(product);

        return mapToResponse(product);
    }

    public List<ProductResponse> getAllProducts() {
        return products.stream()
                .map(this::mapToResponse)
                .toList();
    }

    public List<ProductResponse> sortProducts(String criteria, String direction) {
        Comparator<Product> comparator = getComparator(criteria);

        if (direction.equalsIgnoreCase("desc") || direction.equalsIgnoreCase("azalan")) {
            comparator = comparator.reversed();
        } else if (!direction.equalsIgnoreCase("asc") && !direction.equalsIgnoreCase("artan")) {
            throw new IllegalArgumentException("Sıralama yönü asc/desc veya artan/azalan olmalıdır.");
        }

        return products.stream()
                .sorted(comparator)
                .map(this::mapToResponse)
                .toList();
    }

    public Product findProductByName(String productName) {
        return products.stream()
                .filter(product -> product.getName().equalsIgnoreCase(productName))
                .findFirst()
                .orElseThrow(() -> new IllegalArgumentException("Ürün bulunamadı: " + productName));
    }

    public void decreaseStock(Product product, int quantity) {
        if (quantity < 1) {
            throw new IllegalArgumentException("Adet en az 1 olmalıdır.");
        }

        if (product.getStock() < quantity) {
            throw new IllegalArgumentException("Stokta yeterli ürün bulunmamaktadır.");
        }

        product.setStock(product.getStock() - quantity);
    }

    public void increaseStock(Product product, int quantity) {
        product.setStock(product.getStock() + quantity);
    }

    private Comparator<Product> getComparator(String criteria) {
        return switch (criteria.toLowerCase()) {
            case "name" -> Comparator.comparing(Product::getName);
            case "stock" -> Comparator.comparingInt(Product::getStock);
            case "rating" -> Comparator.comparingDouble(Product::getRating);
            default -> throw new IllegalArgumentException(
                    "Geçersiz sıralama kriteri. Kriter name, stock veya rating olmalıdır."
            );
        };
    }

    private ProductResponse mapToResponse(Product product) {
        return new ProductResponse(
                product.getName(),
                product.getPrice(),
                product.getStock(),
                product.getRating()
        );
    }
}