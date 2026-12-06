// BYOK：使用者自己的 OpenAI API 金鑰，只存在瀏覽器的 localStorage

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "openai-api-key";
const CHANGE_EVENT = "openai-api-key-change";

export function getApiKey(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    // 無痕模式或停用儲存空間時
    return null;
  }
}

export function setApiKey(key: string) {
  localStorage.setItem(STORAGE_KEY, key.trim());
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function clearApiKey() {
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** 只顯示頭尾，避免金鑰整串出現在畫面上 */
export function maskApiKey(key: string) {
  return key.length <= 10 ? "••••" : `${key.slice(0, 3)}••••${key.slice(-4)}`;
}

function subscribe(onChange: () => void) {
  // storage 事件處理其他分頁的變更，自訂事件處理同一分頁
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

/** 目前儲存的金鑰；伺服器端渲染與水合期間一律為 null */
export function useApiKey() {
  return useSyncExternalStore(subscribe, getApiKey, () => null);
}
