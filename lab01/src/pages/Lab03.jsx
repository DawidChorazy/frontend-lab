import Container from 'react-bootstrap/Container';
import MyContainer from '../components/MyContainer';
import PersonProfile from '../components/PersonProfile';

function Lab03() {
  return (
    <Container className="my-5">
      <h1 className="mb-4">Lab03 - Reducer Pattern</h1>
      <MyContainer element={PersonProfile} />
    </Container>
  );
}

export default Lab03;
