package com.neurotwin.app.dto;

public class AiConfigStatusResponse {
    private boolean configured;
    private String provider;
    private String source;
    private String model;
    private String maskedKey;
    private String message;

    public AiConfigStatusResponse() {}

    public AiConfigStatusResponse(boolean configured, String provider, String source, String model, String maskedKey, String message) {
        this.configured = configured;
        this.provider = provider;
        this.source = source;
        this.model = model;
        this.maskedKey = maskedKey;
        this.message = message;
    }

    public boolean isConfigured() { return configured; }
    public void setConfigured(boolean configured) { this.configured = configured; }

    public String getProvider() { return provider; }
    public void setProvider(String provider) { this.provider = provider; }

    public String getSource() { return source; }
    public void setSource(String source) { this.source = source; }

    public String getModel() { return model; }
    public void setModel(String model) { this.model = model; }

    public String getMaskedKey() { return maskedKey; }
    public void setMaskedKey(String maskedKey) { this.maskedKey = maskedKey; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
}
