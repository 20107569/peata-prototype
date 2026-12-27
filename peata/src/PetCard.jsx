export default function PetCard({ name, breed, weight, onEdit }) {
  return (
    <article>
      <h2>{name}</h2>
      <p>Breed: {breed}</p>
      <p>Weight: {weight} kg</p>
      <button type="button" onClick={onEdit}>Edit</button>
    </article>
  )
}