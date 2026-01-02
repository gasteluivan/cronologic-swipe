export type AppState = 'camera' | 'theme-selection' | 'processing' | 'result';

export interface Theme {
  id: string;
  title: string;
  description: string;
  prompt: string;
  thumbnail: string; // URL for a thumbnail representation
  color: string;
}

export interface CapturedImage {
  src: string;
}

export interface GeminiError {
  message: string;
}