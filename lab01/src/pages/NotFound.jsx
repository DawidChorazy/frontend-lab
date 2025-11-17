import Container from 'react-bootstrap/Container';
import Alert from 'react-bootstrap/Alert';

function NotFound() {
  return (
    <Container className="my-5">
      <Alert variant="danger">
        <Alert.Heading>404 - Brak strony</Alert.Heading>
        <p>Strona, której szukasz nie istnieje.</p>
      </Alert>
    </Container>
  );
}

export default NotFound;
