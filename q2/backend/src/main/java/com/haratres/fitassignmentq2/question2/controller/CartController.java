package com.haratres.fitassignmentq2.question2.controller;

import com.haratres.fitassignmentq2.question2.dto.CartAddRequest;
import com.haratres.fitassignmentq2.question2.dto.CartCountResponse;
import com.haratres.fitassignmentq2.question2.dto.CartSummaryResponse;
import com.haratres.fitassignmentq2.question2.service.CartService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/question2/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @PostMapping("/add")
    public CartSummaryResponse addToCart(@Valid @RequestBody CartAddRequest request) {
        return cartService.addToCart(request);
    }

    @GetMapping("/summary")
    public CartSummaryResponse getCartSummary() {
        return cartService.getCartSummary();
    }

    @GetMapping("/count")
    public CartCountResponse getCartItemCount() {
        return cartService.getCartItemCount();
    }

    @DeleteMapping("/remove")
    public CartSummaryResponse removeFromCart(@RequestParam String productName) {
        return cartService.removeFromCart(productName);
    }
}