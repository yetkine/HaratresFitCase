package com.haratres.fitassignmentq2.question2.controller;

import com.haratres.fitassignmentq2.question2.dto.ProductRequest;
import com.haratres.fitassignmentq2.question2.dto.ProductResponse;
import com.haratres.fitassignmentq2.question2.service.ProductService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/question2/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;

    @PostMapping
    public ProductResponse addProduct(@Valid @RequestBody ProductRequest request) {
        return productService.addProduct(request);
    }

    @GetMapping
    public List<ProductResponse> getAllProducts() {
        return productService.getAllProducts();
    }

    @GetMapping("/sort")
    public List<ProductResponse> sortProducts(
            @RequestParam String criteria,
            @RequestParam String direction
    ) {
        return productService.sortProducts(criteria, direction);
    }
}