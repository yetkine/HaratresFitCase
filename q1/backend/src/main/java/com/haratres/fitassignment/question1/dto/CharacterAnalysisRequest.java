package com.haratres.fitassignment.question1.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CharacterAnalysisRequest {

    @NotNull(message = "Maksimum karakter limiti boş olamaz.")
    @Min(value = 1, message = "Maksimum karakter limiti en az 1 olmalıdır.")
    private Integer maxCharacterLimit;

    @NotBlank(message = "Cümle boş olamaz.")
    private String text;

    @NotNull(message = "Büyük/küçük harf duyarlılığı bilgisi boş olamaz.")
    private Boolean caseSensitive;

    @NotBlank(message = "Geçerli bir karakter giriniz.")
    private String characterToAnalyze;
}