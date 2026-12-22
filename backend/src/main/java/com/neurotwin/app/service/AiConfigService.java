package com.neurotwin.app.service;

import com.neurotwin.app.dto.AiConfigStatusResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.concurrent.atomic.AtomicReference;

@Service
public class AiConfigService {

    private final String envApiKey;
    private final AtomicReference<String> runtimeApiKey = new AtomicReference<>(null);
    private final AtomicReference<String> activeModel;
    private final GeminiClientGateway geminiClientGateway;

    public AiConfigService(
            @Value("${gemini.api.key:}") String envApiKey,
            @Value("${gemini.model:gemini-3.5-flash-lite}") String defaultModel,
            GeminiClientGateway geminiClientGateway
    ) {
        this.envApiKey = envApiKey != null ? envApiKey.trim() : "";
        this.activeModel = new AtomicReference<>(defaultModel != null && !defaultModel.isBlank() ? defaultModel.trim() : "gemini-3.5-flash-lite");
        this.geminiClientGateway = geminiClientGateway;
    }

    public String getEffectiveApiKey() {
        String runtime = runtimeApiKey.get();
        if (runtime != null && !runtime.isBlank()) {
            return runtime;
        }
        return envApiKey;
    }

    public boolean isConfigured() {
        String key = getEffectiveApiKey();
        return key != null && !key.isBlank();
    }

    public String getActiveModel() {
        return activeModel.get();
    }

    public void updateActiveModel(String model) {
        if (model != null && !model.isBlank()) {
            activeModel.set(model.trim());
        }
    }

    public AiConfigStatusResponse getStatus() {
        String runtime = runtimeApiKey.get();
        if (runtime != null && !runtime.isBlank()) {
            return new AiConfigStatusResponse(
                    true,
                    "gemini",
                    "runtime",
                    activeModel.get(),
                    maskKey(runtime),
                    "Google Gemini API configured on backend (runtime settings)."
            );
        }
        if (!envApiKey.isBlank()) {
            return new AiConfigStatusResponse(
                    true,
                    "gemini",
                    "env",
                    activeModel.get(),
                    maskKey(envApiKey),
                    "Google Gemini API configured from backend GEMINI_API_KEY environment variable."
            );
        }
        return new AiConfigStatusResponse(
                false,
                "gemini",
                "none",
                activeModel.get(),
                null,
                "AI service is not configured. Set GEMINI_API_KEY on the backend or add your Gemini API key in settings."
        );
    }

    public AiConfigStatusResponse configureAndValidate(String rawApiKey, String provider) {
        String trimmedKey = rawApiKey != null ? rawApiKey.trim() : "";
        if (trimmedKey.isEmpty()) {
            throw new IllegalArgumentException("Please enter a valid Google Gemini API key.");
        }

        if (provider != null && !provider.isBlank()
                && !"gemini".equalsIgnoreCase(provider.trim())
                && !"auto".equalsIgnoreCase(provider.trim())) {
            throw new IllegalArgumentException("Only Google Gemini API keys are supported by this backend.");
        }

        if (trimmedKey.startsWith("sk-")) {
            throw new IllegalArgumentException("That looks like an OpenAI/Anthropic key (sk-...). Please enter a Google Gemini API key.");
        }

        String resolvedModel = geminiClientGateway.validateAndResolveModel(trimmedKey, activeModel.get());
        runtimeApiKey.set(trimmedKey);
        activeModel.set(resolvedModel);

        return new AiConfigStatusResponse(
                true,
                "gemini",
                "runtime",
                resolvedModel,
                maskKey(trimmedKey),
                "Google Gemini API key validated and stored securely on backend (" + resolvedModel + ")."
        );
    }

    public AiConfigStatusResponse clearRuntimeKey() {
        runtimeApiKey.set(null);
        return getStatus();
    }

    private String maskKey(String key) {
        if (key == null || key.length() <= 8) {
            return "••••";
        }
        return key.substring(0, 4) + "••••" + key.substring(key.length() - 4);
    }
}
