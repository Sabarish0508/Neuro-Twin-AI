package com.neurotwin.app.dto;

public class AiChatResponse {
    private String text;
    private boolean isLiveLlm;
    private String provider;
    private String model;
    private String notice;
    private String error;
    private AiActionProposal pendingAction;

    public AiChatResponse() {}

    public String getText() { return text; }
    public void setText(String text) { this.text = text; }

    public boolean isLiveLlm() { return isLiveLlm; }
    public void setLiveLlm(boolean liveLlm) { isLiveLlm = liveLlm; }

    public String getProvider() { return provider; }
    public void setProvider(String provider) { this.provider = provider; }

    public String getModel() { return model; }
    public void setModel(String model) { this.model = model; }

    public String getNotice() { return notice; }
    public void setNotice(String notice) { this.notice = notice; }

    public String getError() { return error; }
    public void setError(String error) { this.error = error; }

    public AiActionProposal getPendingAction() { return pendingAction; }
    public void setPendingAction(AiActionProposal pendingAction) { this.pendingAction = pendingAction; }
}
