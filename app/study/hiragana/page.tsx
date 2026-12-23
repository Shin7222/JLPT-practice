import KanaHero from "../../components/KanaHero";
import HiraganaUnlocked from "../../components/HiraganaUnlocked";

export default async function HiraganaPage({
  searchParams,
}: {
  searchParams: Promise<{ salah?: string }>;
}) {
  const { salah } = await searchParams;
  return (
    <>
      <KanaHero title="Hiragana" quizHref="/study/hiragana/quiz" />

      <HiraganaUnlocked salah={salah} />
    </>
  );
}
