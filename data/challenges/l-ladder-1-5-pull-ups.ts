import { Challenge } from "@/types/challenge";
import { lLadder15 } from "../schemes/l-ladder-1-5";
import { pullUps } from "../exercises/pull-ups";

export const lLadder15PullUps: Challenge = {
  id: "l-ladder-1-5-pull-ups",
  slug: "l-ladder-1-5-pull-ups",

  scheme: lLadder15,
  exercise: pullUps,
};