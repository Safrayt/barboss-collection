import { challenges } from "@/data/challenges";
import { ChallengePreview } from "@/components/ChallengePreview";

export default function HomePage() {
  return (
    <main>
      <h1>BarBoss Collection</h1>

      <h2>Доступные вызовы</h2>

      {challenges.map((challenge) => (
        <ChallengePreview
          key={challenge.id}
          challenge={challenge}
        />
      ))}
    </main>
  );
}