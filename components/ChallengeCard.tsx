import { Challenge } from "@/types/challenge";

interface ChallengeCardProps {
  challenge: Challenge;
}

export function ChallengeCard({ challenge }: ChallengeCardProps) {
  return (
    <article>
      <h2>{challenge.scheme.title}</h2>

      <p>{challenge.exercise.title}</p>

      <p>{challenge.scheme.description}</p>

      <h3>Как выполнять</h3>

      <ol>
        {challenge.scheme.instructions.map((instruction) => (
          <li key={instruction}>{instruction}</li>
        ))}
      </ol>

      <button>Получить карточку</button>
    </article>
  );
}