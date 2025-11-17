import { useParams } from 'react-router';
import useFetch from '../data/useFetch';
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';

function Lab5UserDetails() {
  const { id } = useParams();
  const [users] = useFetch("https://jsonplaceholder.typicode.com/users");
  
  const user = users.find(u => u.id === parseInt(id));

  if (!user) {
    return <div className="container mt-4"><p>Ładowanie danych użytkownika...</p></div>;
  }

  return (
    <div className="container mt-4">
      <h1>Szczegóły użytkownika</h1>
      <Card className="mt-3">
        <Card.Header as="h5">{user.name}</Card.Header>
        <Card.Body>
          <ListGroup variant="flush">
            <ListGroup.Item><strong>Username:</strong> {user.username}</ListGroup.Item>
            <ListGroup.Item><strong>Email:</strong> {user.email}</ListGroup.Item>
            <ListGroup.Item><strong>Phone:</strong> {user.phone}</ListGroup.Item>
            <ListGroup.Item><strong>Website:</strong> {user.website}</ListGroup.Item>
            <ListGroup.Item>
              <strong>Address:</strong><br />
              {user.address.street}, {user.address.suite}<br />
              {user.address.city}, {user.address.zipcode}
            </ListGroup.Item>
            <ListGroup.Item>
              <strong>Company:</strong> {user.company.name}<br />
              {user.company.catchPhrase}
            </ListGroup.Item>
          </ListGroup>
        </Card.Body>
      </Card>
    </div>
  );
}

export default Lab5UserDetails;
