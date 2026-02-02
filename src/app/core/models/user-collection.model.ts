import { Movie } from './movie.model';

export interface UserCollection {
  id?: string;
  title: string;
  description: string;
  movies?: Movie[];
}