package com.haratres.fitassignmentq2.question2.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class ProductRequest {

    @NotBlank(message = "Ürün adı boş olamaz.")
    @Size(max = 20, message = "Ürün adı en fazla 20 karakter olmalıdır.")
    private String name;

    @DecimalMin(value = "1.0", message = "Fiyat en az 1 olmalıdır.")
    @DecimalMax(value = "100.0", message = "Fiyat en fazla 100 olmalıdır.")
    private double price;

    @Min(value = 1, message = "Stok miktarı en az 1 olmalıdır.")
    private int stock;

    @DecimalMin(value = "0.0", message = "Değerlendirme puanı en az 0 olmalıdır.")
    @DecimalMax(value = "5.0", message = "Değerlendirme puanı en fazla 5 olmalıdır.")
    private double rating;
}