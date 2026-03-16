import Link from "next/link";
import spaceships from "@/data/spaceships.json";
export default function Page() {
  return(
    <main>
      <h1>Todas as Espaçonaves</h1>
      <ul>
        {spaceships.map((spaceship) => (
          <li key={spaceship.id}>
            <Link className="btn" href={`/spaceships/${spaceship.id}`}>
              {spaceship.name}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}