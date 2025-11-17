import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { NavLink } from 'react-router';

function NavBarMenuApp() {
  return (
    <Navbar bg="dark" data-bs-theme="dark" expand="lg" className="bg-body-tertiary">
      <Container fluid>
        <Navbar.Brand href="home">React Lab</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="home">Home</Nav.Link>
            <Nav.Link as={NavLink} to="lab01">Laboratorium 1</Nav.Link>
            <Nav.Link as={NavLink} to="lab02">Laboratorium 2</Nav.Link>
            <Nav.Link as={NavLink} to="lab03">Laboratorium 3</Nav.Link>
            <Nav.Link as={NavLink} to="lab5">Laboratorium 5</Nav.Link>
            <Nav.Link as={NavLink} to="lab4/add">Dodaj osobę</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBarMenuApp;
