"use client";
import { useParams } from "next/navigation";
import spaceships from "@/data/spaceships.json";
import Link from "next/link";
export default function Page() {
  const { category } = useParams();
  if (!category || typeof category !== "string") return null;

  const categorySpaceships = spaceships.filter((ship) => ship.category.replace(" ", "_") === category);

  if (categorySpaceships.length === 0) return null;
  return (
    <main>
      <h1>{category.replace("_", " ")}</h1>
      <ul>
        {categorySpaceships.map((ship) => (
          <li key={ship.id}>
            <Link className="btn" href={`/spaceships/${ship.id}`}>
              {ship.name}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}