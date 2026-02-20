// Generates and persists a unique browser session ID for anonymous voting
export const getSessionId = (): string => {
  const key = "peller_session_id";
  let id = localStorage.getItem(key);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(key, id);
  }
  return id;
};
