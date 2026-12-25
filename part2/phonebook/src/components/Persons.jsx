const Persons = ({ persons, onDelete }) => {
  return (
    <div>
      {persons.map((person) => (
        <p key={person.id}>
          {person.name} {person.number}{' '}
          <button type="button" onClick={() => onDelete(person)}>
            delete
          </button>
        </p>
      ))}
    </div>
  )
}

export default Persons