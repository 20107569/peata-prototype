export default function PetCard({ name, breed, weight, onEdit, onDelete }) {
  return (
    <article>
      <h2>{name}</h2>
      <p>Breed: {breed}</p>
      <p>Weight: {weight} kg</p>
      <button type="button" onClick={onEdit}>Edit</button>
      <button type="button" onClick={onDelete}>Delete</button>
    </article>
  )
}