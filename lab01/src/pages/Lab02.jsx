import Container from 'react-bootstrap/Container';
import Alert from 'react-bootstrap/Alert';
import { useParams } from 'react-router';
import { people } from '../module-data';
import ProfileCard from '../components/ProfileCard';

function Lab02() {
  const { id } = useParams();
  
  // Sprawdzenie czy id jest podane
  if (!id) {
    return (
      <Container className="my-5">
        <Alert variant="warning">
          <Alert.Heading>Brak identyfikatora osoby</Alert.Heading>
          <p>Nie podano identyfikatora osoby w adresie URL.</p>
        </Alert>
      </Container>
    );
  }
  
  // Wyszukanie osoby po id
  const person = people.find(p => p.id === parseInt(id));
  
  // Sprawdzenie czy osoba została znaleziona
  if (!person) {
    return (
      <Container className="my-5">
        <Alert variant="danger">
          <Alert.Heading>Nie znaleziono osoby</Alert.Heading>
          <p>Nie znaleziono osoby o identyfikatorze: {id}</p>
        </Alert>
      </Container>
    );
  }
  
  // Wyświetlenie profilu osoby
  return (
    <Container className="my-5">
      <h1 className="mb-4">Lab02 - Profil osoby</h1>
      <div className="d-flex justify-content-center">
        <div style={{ maxWidth: '500px', width: '100%' }}>
          <ProfileCard 
            name={person.name}
            email={person.email}
            birthDate={person.birthDate}
            phone={person.phone}
          />
        </div>
      </div>
    </Container>
  );
}

export default Lab02;
