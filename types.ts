
export interface Question {
  id: string;
  expression: string;
  options: number[];
  answer: number;
}

export enum GameStatus {
  START = 'START',
  PLAYING = 'PLAYING',
  FINISHED = 'FINISHED'
}

export enum Team {
  BLUE = 'BLUE',
  RED = 'RED'
}
