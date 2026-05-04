package com.haratres.fitassignment.question1.service;

import com.haratres.fitassignment.question1.dto.CharacterAnalysisRequest;
import com.haratres.fitassignment.question1.dto.CharacterAnalysisResponse;
import org.springframework.stereotype.Service;

@Service
public class CharacterAnalysisService {

    public CharacterAnalysisResponse analyze(CharacterAnalysisRequest request) {

        validateRequest(request);

        String text = request.getText();
        String targetCharacter = request.getCharacterToAnalyze();

        if (!request.getCaseSensitive()) {
            text = text.toLowerCase();
            targetCharacter = targetCharacter.toLowerCase();
        }

        char target = targetCharacter.charAt(0);
        int count = 0;

        for (int i = 0; i < text.length(); i++) {
            if (text.charAt(i) == target) {
                count++;
            }
        }

        String message = "Girilen cümlede '"
                + request.getCharacterToAnalyze()
                + "' karakteri toplamda "
                + count
                + " defa geçmektedir.";

        return new CharacterAnalysisResponse(
                request.getCharacterToAnalyze(),
                count,
                message
        );
    }

    private void validateRequest(CharacterAnalysisRequest request) {

        if (request.getText().length() > request.getMaxCharacterLimit()) {
            throw new IllegalArgumentException("Girilen cümle maksimum karakter limitini aşamaz.");
        }

        if (request.getCharacterToAnalyze().length() != 1) {
            throw new IllegalArgumentException("Analiz etmek için yalnızca bir karakter giriniz.");
        }
    }
}