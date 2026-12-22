package com.neurotwin.app.service;

import com.google.genai.Client;
import com.google.genai.Pager;
import com.google.genai.errors.ApiException;
import com.google.genai.types.Content;
import com.google.genai.types.GenerateContentConfig;
import com.google.genai.types.GenerateContentResponse;
import com.google.genai.types.ListModelsConfig;
import com.google.genai.types.Model;
import com.google.genai.types.Part;
import com.neurotwin.app.dto.ChatMessageDto;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Component
public class GoogleGenAiClientGateway implements GeminiClientGateway {

    @Override
    public String validateAndResolveModel(String apiKey, String preferredModel) {
        try (Client client = Client.builder().apiKey(apiKey).build()) {
            return resolveAvailableModel(client, preferredModel, Set.of());
        } catch (ApiException ex) {
            throw new IllegalArgumentException(formatApiError(ex), ex);
        } catch (Exception ex) {
            throw new IllegalStateException("Unable to reach Google Gemini API: " + safeMessage(ex), ex);
        }
    }

    @Override
    public GeminiGenerationResult generateContent(
            String apiKey,
            String model,
            String systemInstruction,
            List<ChatMessageDto> history,
            String prompt
    ) {
        try (Client client = Client.builder().apiKey(apiKey).build()) {
            List<Content> contents = buildConversationContents(history, prompt);
            GenerateContentConfig config = GenerateContentConfig.builder()
                    .systemInstruction(Content.fromParts(Part.fromText(systemInstruction)))
                    .temperature(0.25f)
                    .maxOutputTokens(1200)
                    .build();

            Set<String> excluded = new HashSet<>();
            String targetModel = normalizeModelName(model);

            for (int attempt = 0; attempt < 3; attempt++) {
                try {
                    GenerateContentResponse response = client.models.generateContent(targetModel, contents, config);
                    String text = response.text();
                    if (text == null || text.isBlank()) {
                        throw new IllegalStateException("Gemini returned an empty response.");
                    }
                    return new GeminiGenerationResult(text.trim(), targetModel);
                } catch (ApiException ex) {
                    if (ex.code() == 404 && attempt < 2) {
                        excluded.add(targetModel);
                        targetModel = resolveAvailableModel(client, "", excluded);
                        continue;
                    }
                    throw new IllegalStateException(formatApiError(ex), ex);
                }
            }
            throw new IllegalStateException("No working Gemini generateContent model was found.");
        } catch (IllegalStateException | IllegalArgumentException ex) {
            throw ex;
        } catch (Exception ex) {
            throw new IllegalStateException("Gemini API request failed: " + safeMessage(ex), ex);
        }
    }

    private String resolveAvailableModel(Client client, String preferredModel, Set<String> excludedModels) {
        Pager<Model> pager = client.models.list(ListModelsConfig.builder().pageSize(100).build());
        List<String> generateCapable = new ArrayList<>();
        for (Model m : pager) {
            List<String> actions = m.supportedActions().orElse(List.of());
            if (!actions.contains("generateContent")) {
                continue;
            }
            m.name().ifPresent(raw -> {
                String normalized = normalizeModelName(raw);
                if (!excludedModels.contains(normalized)) {
                    generateCapable.add(normalized);
                }
            });
        }

        if (generateCapable.isEmpty()) {
            throw new IllegalArgumentException("API key is valid, but no generateContent-capable Gemini models were available.");
        }

        String normalizedPreferred = normalizeModelName(preferredModel);
        if (!normalizedPreferred.isBlank() && generateCapable.contains(normalizedPreferred)) {
            return normalizedPreferred;
        }

        // Prefer current recommended Flash models first
        List<String> preferredOrder = List.of(
                "gemini-3.5-flash-lite",
                "gemini-3.8-flash",
                "gemini-3-flash",
                "gemini-3.5-flash"
        );
        for (String rec : preferredOrder) {
            if (generateCapable.contains(rec)) {
                return rec;
            }
        }

        // Otherwise pick newest general-purpose Gemini Flash model (skip legacy 2.0/2.5 and specialized tts/image/audio/live)
        for (int i = generateCapable.size() - 1; i >= 0; i--) {
            String candidate = generateCapable.get(i);
            String lower = candidate.toLowerCase();
            if (lower.startsWith("gemini-")
                    && lower.contains("flash")
                    && !lower.contains("2.0")
                    && !lower.contains("2.5")
                    && !lower.contains("tts")
                    && !lower.contains("image")
                    && !lower.contains("audio")
                    && !lower.contains("live")) {
                return candidate;
            }
        }

        for (String candidate : generateCapable) {
            String lower = candidate.toLowerCase();
            if (lower.startsWith("gemini-")
                    && lower.contains("flash")
                    && !lower.contains("tts")
                    && !lower.contains("image")
                    && !lower.contains("audio")
                    && !lower.contains("live")) {
                return candidate;
            }
        }

        for (String candidate : generateCapable) {
            if (candidate.toLowerCase().startsWith("gemini-")) {
                return candidate;
            }
        }

        return generateCapable.get(0);
    }

    private List<Content> buildConversationContents(List<ChatMessageDto> history, String prompt) {
        List<Content> contents = new ArrayList<>();
        boolean seenUserTurn = false;

        if (history != null) {
            for (ChatMessageDto item : history) {
                if (item == null || item.getText() == null || item.getText().isBlank()) {
                    continue;
                }
                String role = "user".equalsIgnoreCase(item.getSender()) ? "user" : "model";
                if (!seenUserTurn && "model".equals(role)) {
                    continue;
                }
                seenUserTurn = true;
                contents.add(Content.builder()
                        .role(role)
                        .parts(List.of(Part.fromText(item.getText().trim())))
                        .build());
            }
        }

        String trimmedPrompt = prompt == null ? "" : prompt.trim();
        boolean appendCurrentPrompt = true;
        if (!contents.isEmpty()) {
            Content last = contents.get(contents.size() - 1);
            String lastRole = last.role().orElse("");
            String lastText = last.text();
            if ("user".equals(lastRole) && trimmedPrompt.equals(lastText != null ? lastText.trim() : "")) {
                appendCurrentPrompt = false;
            }
        }

        if (appendCurrentPrompt && !trimmedPrompt.isBlank()) {
            contents.add(Content.builder()
                    .role("user")
                    .parts(List.of(Part.fromText(trimmedPrompt)))
                    .build());
        }

        return contents;
    }

    private String normalizeModelName(String model) {
        if (model == null) {
            return "";
        }
        String trimmed = model.trim();
        return trimmed.startsWith("models/") ? trimmed.substring("models/".length()) : trimmed;
    }

    private String formatApiError(ApiException ex) {
        int code = ex.code();
        if (code == 400 || code == 401 || code == 403) {
            return "Invalid or unauthorized Gemini API key (HTTP " + code + "). Please verify your key in Google AI Studio.";
        }
        if (code == 429) {
            return "Gemini API rate limit or quota exceeded (HTTP 429). Please retry shortly or check quota.";
        }
        return "Gemini API error (HTTP " + code + "): " + safeMessage(ex);
    }

    private String safeMessage(Exception ex) {
        String msg = ex.getMessage();
        if (msg == null || msg.isBlank()) {
            return ex.getClass().getSimpleName();
        }
        return msg.replaceAll("key=[^&\\s]+", "key=***");
    }
}
