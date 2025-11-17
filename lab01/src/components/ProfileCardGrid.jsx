import ProfileCard from './ProfileCard';

function ProfileCardGrid({ columns, people }) {
  const colClass = columns === 2 ? 'col-md-6' : columns === 3 ? 'col-lg-4 col-md-6' : columns === 4 ? 'col-xl-3 col-lg-4 col-md-6' : 'col-12';

  return (
    <div className="container-fluid py-4">
      <div className="row g-4">
        {people.map(person => (
          <div key={person.id} className={colClass}>
            <ProfileCard 
              name={person.name} 
              email={person.email} 
              birthDate={person.birthDate} 
              phone={person.phone}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProfileCardGrid;
