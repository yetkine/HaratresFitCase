package com.haratres.fitassignmentq2.question2.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ProductResponse {

    private String name;
    private double price;
    private int stock;
    private double rating;
}