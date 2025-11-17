import NavBarMenuApp from '../components/NavBarMenuApp';
import FooterApp from '../components/FooterApp';
import Container from 'react-bootstrap/Container';
import { Outlet } from 'react-router';

function RootLayout() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBarMenuApp />
      <Container className="my-4" style={{ flex: 1 }}>
        <Outlet />
      </Container>
      <FooterApp />
    </div>
  );
}

export default RootLayout;
