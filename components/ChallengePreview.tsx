import Link from "next/link";

import { Challenge } from "@/types/challenge";

type ChallengePreviewProps = {
  challenge: Challenge;
};

export function ChallengePreview({
  challenge,
}: ChallengePreviewProps) {
  return (
    <article>
      <h2>{challenge.scheme.title}</h2>

      <p>{challenge.exercise.title}</p>

      <Link href={`/challenge/${challenge.slug}`}>
        Открыть вызов →
      </Link>
    </article>
  );
}