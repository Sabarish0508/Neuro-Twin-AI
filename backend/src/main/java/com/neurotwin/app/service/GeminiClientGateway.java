package com.neurotwin.app.service;

import com.neurotwin.app.dto.ChatMessageDto;

import java.util.List;

public interface GeminiClientGateway {

    String validateAndResolveModel(String apiKey, String preferredModel);

    GeminiGenerationResult generateContent(
            String apiKey,
            String model,
            String systemInstruction,
            List<ChatMessageDto> history,
            String prompt
    );

    record GeminiGenerationResult(String text, String modelUsed) {}
}
