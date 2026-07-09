import { ChallengeCard } from "@/components/ChallengeCard";
import { getChallengeBySlug } from "@/data/challenges";
import { notFound } from "next/navigation";

type ChallengePageProps = {
  params: {
    slug: string;
  };
};

export default function ChallengePage({ params }: ChallengePageProps) {
  const challenge = getChallengeBySlug(params.slug);

  if (!challenge) {
    notFound();
  }

  return (
    <main>
      <ChallengeCard challenge={challenge} />
    </main>
  );
}