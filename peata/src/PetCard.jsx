export default function PetCard({ name, breed, weight }) {
  return (
    <article>
      <h2>{name}</h2>
      <p>Breed: {breed}</p>
      <p>Weight: {weight} kg</p>
    </article>
  )
}