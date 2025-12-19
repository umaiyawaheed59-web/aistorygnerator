
export interface StoryInput {
  characterName: string;
  setting: string;
  genre: string;
  theme: string;
}

export enum AppState {
  INPUT = 'INPUT',
  LOADING = 'LOADING',
  STORY = 'STORY',
  ERROR = 'ERROR'
}

export interface StoryResult {
  title: string;
  content: string;
}
