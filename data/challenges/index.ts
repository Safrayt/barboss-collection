export { lLadder15PullUps } from "./l-ladder-1-5-pull-ups";

import { lLadder15PullUps } from "./l-ladder-1-5-pull-ups";

export const challenges = [
  lLadder15PullUps,
];

export function getChallengeBySlug(slug: string) {
  return challenges.find((challenge) => challenge.slug === slug);
}