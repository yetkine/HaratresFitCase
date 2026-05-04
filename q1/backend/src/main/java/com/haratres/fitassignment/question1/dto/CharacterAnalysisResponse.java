package com.haratres.fitassignment.question1.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class CharacterAnalysisResponse {

    private String character;
    private int count;
    private String message;
}