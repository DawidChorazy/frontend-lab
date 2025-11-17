import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import useData from '../data/useData';

function MyContainer({ element: Element }) {
  const items = useData();

  return (
    <Container fluid className="py-4">
      <Row className="g-4">
        {items.map((item) => (
          <Col key={item.id} lg={4} md={6} xs={12}>
            <Element {...item} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default MyContainer;
