export default function AddPetForm({ form, onChange, onSubmit, editing }) {
  return (
    <form onSubmit={onSubmit}>
      <h2>{editing ? 'Edit pet' : 'Add a pet'}</h2>

      <p>
        <label>
          Name <input name="name" value={form.name} onChange={onChange} required />
        </label>
      </p>

      <p>
        <label>
          Breed <input name="breed" value={form.breed} onChange={onChange} required />
        </label>
      </p>

      <p>
        <label>
          Weight (kg)
          <input
            name="weight"
            type="number"
            min="0.01"
            step="0.01"
            value={form.weight}
            onChange={onChange}
            required
          />
        </label>
      </p>

      <button type="submit">{editing ? 'Save Changes' : 'Add Pet'}</button>
    </form>
  )
}