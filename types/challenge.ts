import { Exercise } from "./exercise";
import { Scheme } from "./scheme";

export interface Challenge {
  id: string;
  slug: string;

  scheme: Scheme;
  exercise: Exercise;
}