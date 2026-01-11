import { Navbar, Container, Button } from "react-bootstrap";
export default function NavbarComponent() {
  return (
    <Navbar bg="dark" variant="dark">
      <Container>
        <Navbar.Brand href="#home">MyApp</Navbar.Brand>
        <Button variant="primary">Login </Button>
      </Container>
    </Navbar>
  );
}
