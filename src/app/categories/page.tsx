import Link from "next/link";
import spaceships from "@/data/spaceships.json";
export default function Page() {
  const categoriesSet = new Set(spaceships.map((ship) => ship.category));
  const categoriesArray = Array.from(categoriesSet);
  return (
    <main>
      <h1>Categorias</h1>
      <ul>
        {categoriesArray.map((category) => (
          <li key={category}>
            <Link className="btn" href={`/categories/${category.replace(" ", "_")}`}>{category}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
