// Backend-proxied Google Gemini GenAI service (API key never leaves or resides in browser storage)

const AI_BASE_URL = 'http://localhost:8080/api/ai';

const parseJsonSafe = async (res) => {
  try {
    return await res.json();
  } catch {
    return {};
  }
};

export const fetchAiConfigStatus = async () => {
  const res = await fetch(`${AI_BASE_URL}/config/status`);
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(data.error || data.message || `Failed to check AI configuration (HTTP ${res.status}).`);
  }
  return data;
};

export const saveAiConfig = async ({ apiKey, provider = 'gemini' }) => {
  const res = await fetch(`${AI_BASE_URL}/config`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ apiKey, provider })
  });
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(data.error || data.message || `Failed to validate API key (HTTP ${res.status}).`);
  }
  return data;
};

export const clearAiConfig = async () => {
  const res = await fetch(`${AI_BASE_URL}/config`, { method: 'DELETE' });
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(data.error || data.message || `Failed to clear runtime API key (HTTP ${res.status}).`);
  }
  return data;
};

export const sendChatMessage = async ({ prompt, history = [], telemetryContext = {} }) => {
  const res = await fetch(`${AI_BASE_URL}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      prompt,
      history: history.map((m) => ({
        sender: m.sender,
        text: m.text
      })),
      telemetryContext
    })
  });

  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(data.error || data.message || `Gemini backend request failed (HTTP ${res.status}).`);
  }

  return data;
};

export const confirmAiAction = async (actionPayload) => {
  const res = await fetch(`${AI_BASE_URL}/actions/confirm`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...actionPayload,
      confirmed: true
    })
  });

  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(data.error || data.message || `Failed to confirm action (HTTP ${res.status}).`);
  }
  return data;
};
