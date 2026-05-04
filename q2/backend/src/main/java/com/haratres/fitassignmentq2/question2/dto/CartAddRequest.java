package com.haratres.fitassignmentq2.question2.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CartAddRequest {

    @NotBlank(message = "Ürün adı boş olamaz.")
    private String productName;

    @Min(value = 1, message = "Adet en az 1 olmalıdır.")
    private int quantity;
}