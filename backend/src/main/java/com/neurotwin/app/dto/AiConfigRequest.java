package com.neurotwin.app.dto;

public class AiConfigRequest {
    private String apiKey;
    private String provider;

    public AiConfigRequest() {}

    public String getApiKey() { return apiKey; }
    public void setApiKey(String apiKey) { this.apiKey = apiKey; }

    public String getProvider() { return provider; }
    public void setProvider(String provider) { this.provider = provider; }
}
