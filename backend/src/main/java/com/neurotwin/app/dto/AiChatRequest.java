package com.neurotwin.app.dto;

import java.util.List;
import java.util.Map;

public class AiChatRequest {
    private String prompt;
    private List<ChatMessageDto> history;
    private Map<String, Object> telemetryContext;

    public AiChatRequest() {}

    public String getPrompt() { return prompt; }
    public void setPrompt(String prompt) { this.prompt = prompt; }

    public List<ChatMessageDto> getHistory() { return history; }
    public void setHistory(List<ChatMessageDto> history) { this.history = history; }

    public Map<String, Object> getTelemetryContext() { return telemetryContext; }
    public void setTelemetryContext(Map<String, Object> telemetryContext) { this.telemetryContext = telemetryContext; }
}
