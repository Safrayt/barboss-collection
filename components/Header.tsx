import Link from "next/link";

export function Header() {
  return (
    <header>
      <h1>BarBoss Collection</h1>

      <nav>
        <Link href="/">Главная</Link>{" "}
        <Link href="/collection">Коллекция</Link>
      </nav>

      <hr />
    </header>
  );
}