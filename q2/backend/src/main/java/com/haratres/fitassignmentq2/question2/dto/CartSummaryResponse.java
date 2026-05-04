package com.haratres.fitassignmentq2.question2.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.List;

@Data
@AllArgsConstructor
public class CartSummaryResponse {

    private List<CartItemResponse> items;
    private double totalAmount;
}