import Container from 'react-bootstrap/Container';

function FooterApp() {
  return (
    <footer className="bg-dark text-white mt-5 py-4">
      <Container fluid>
        <div className="text-center">
          <p className="mb-2">© 2025 WSEI - Wyższa Szkoła Ekonomii i Informatyki w Krakowie</p>
          <p className="mb-0">
            <strong>Autor:</strong> dawid.chorazy@microsoft.wsei.edu.pl
          </p>
        </div>
      </Container>
    </footer>
  );
}

export default FooterApp;
