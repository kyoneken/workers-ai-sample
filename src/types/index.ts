export interface Env {
  AI: Ai;
}

export interface TranslateRequest {
  text: string;
  source_lang?: string;
  target_lang: string;
}

export interface TranslateResponse {
  translated_text: string;
  source_lang?: string;
  target_lang: string;
}
