package com.haratres.fitassignmentq2.question2.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class CartItemResponse {

    private String productName;
    private int quantity;
    private double originalUnitPrice;
    private double discountedUnitPrice;
    private double totalPrice;
}