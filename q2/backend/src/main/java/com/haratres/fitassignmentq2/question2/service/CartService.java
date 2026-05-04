package com.haratres.fitassignmentq2.question2.service;

import com.haratres.fitassignmentq2.question2.dto.CartAddRequest;
import com.haratres.fitassignmentq2.question2.dto.CartCountResponse;
import com.haratres.fitassignmentq2.question2.dto.CartItemResponse;
import com.haratres.fitassignmentq2.question2.dto.CartSummaryResponse;
import com.haratres.fitassignmentq2.question2.model.CartItem;
import com.haratres.fitassignmentq2.question2.model.Product;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class CartService {

    private final ProductService productService;
    private final List<CartItem> cartItems = new ArrayList<>();

    public CartService(ProductService productService) {
        this.productService = productService;
    }

    public CartSummaryResponse addToCart(CartAddRequest request) {
        Product product = productService.findProductByName(request.getProductName());

        productService.decreaseStock(product, request.getQuantity());

        CartItem existingCartItem = cartItems.stream()
                .filter(cartItem -> cartItem.getProduct().getName().equalsIgnoreCase(product.getName()))
                .findFirst()
                .orElse(null);

        if (existingCartItem != null) {
            existingCartItem.setQuantity(existingCartItem.getQuantity() + request.getQuantity());
        } else {
            CartItem cartItem = new CartItem(product, request.getQuantity());
            cartItems.add(cartItem);
        }

        return getCartSummary();
    }

    public CartSummaryResponse removeFromCart(String productName) {
    CartItem cartItemToRemove = cartItems.stream()
            .filter(cartItem -> cartItem.getProduct().getName().equalsIgnoreCase(productName))
            .findFirst()
            .orElseThrow(() -> new IllegalArgumentException("Sepette bu ürün bulunamadı: " + productName));

    productService.increaseStock(cartItemToRemove.getProduct(), 1);

    int updatedQuantity = cartItemToRemove.getQuantity() - 1;

    if (updatedQuantity <= 0) {
        cartItems.remove(cartItemToRemove);
    } else {
        cartItemToRemove.setQuantity(updatedQuantity);
    }

    return getCartSummary();
    }

    public CartSummaryResponse getCartSummary() {
        List<CartItemResponse> responseItems = new ArrayList<>();
        double totalAmount = 0;

        for (int i = 0; i < cartItems.size(); i++) {
            CartItem currentItem = cartItems.get(i);

            double originalUnitPrice = currentItem.getProduct().getPrice();
            double discountedUnitPrice = originalUnitPrice;

            if (i < cartItems.size() - 1) {
                CartItem nextItem = cartItems.get(i + 1);
                double nextUnitPrice = nextItem.getProduct().getPrice();

                if (originalUnitPrice > nextUnitPrice) {
                    discountedUnitPrice = originalUnitPrice - nextUnitPrice;
                }
            }

            double itemTotalPrice = discountedUnitPrice * currentItem.getQuantity();
            totalAmount += itemTotalPrice;

            responseItems.add(new CartItemResponse(
                    currentItem.getProduct().getName(),
                    currentItem.getQuantity(),
                    originalUnitPrice,
                    discountedUnitPrice,
                    itemTotalPrice
            ));
        }

        return new CartSummaryResponse(responseItems, totalAmount);
    }

    public CartCountResponse getCartItemCount() {
        int count = cartItems.stream()
                .mapToInt(CartItem::getQuantity)
                .sum();

        return new CartCountResponse(count);
    }

    public List<CartItem> getCartItems() {
        return cartItems;
    }
}