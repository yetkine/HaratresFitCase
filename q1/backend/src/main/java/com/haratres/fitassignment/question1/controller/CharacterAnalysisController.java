package com.haratres.fitassignment.question1.controller;

import com.haratres.fitassignment.question1.dto.CharacterAnalysisRequest;
import com.haratres.fitassignment.question1.dto.CharacterAnalysisResponse;
import com.haratres.fitassignment.question1.service.CharacterAnalysisService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/question1")
@RequiredArgsConstructor
public class CharacterAnalysisController {

    private final CharacterAnalysisService characterAnalysisService;

    @PostMapping("/analyze")
    public CharacterAnalysisResponse analyzeCharacter(
            @Valid @RequestBody CharacterAnalysisRequest request
    ) {
        return characterAnalysisService.analyze(request);
    }
}