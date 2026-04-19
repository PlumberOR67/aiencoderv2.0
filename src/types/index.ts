export type DataType = 'categorical' | 'text' | 'numeric';

export const COLOR_CATEGORIES = ['Красный', 'Синий', 'Зелёный'] as const;
export type Color = (typeof COLOR_CATEGORIES)[number];

export interface Prediction {
  label: string;
  confidence: number;
}

export interface TokenEmbedding {
  token: string;
  vector: number[];
}
