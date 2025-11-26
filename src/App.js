import "./App.css";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
function App() {
  return (
    <div className="App">
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#link">Link</Nav.Link>
              <NavDropdown title="Dropdown" id="basic-nav-dropdown">
                <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
                <NavDropdown.Item href="#action/3.2">
                  Another action
                </NavDropdown.Item>
                <NavDropdown.Item href="#action/3.3">
                  Something
                </NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item href="#action/3.4">
                  Separated link
                </NavDropdown.Item>
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <div id="divCard">
        <div class="pricing">
          <h2 class="title">Basic Plan</h2>
          <p class="price">$9.99 /month</p>

          <ul class="features">
            <li>1 GB Storage</li>
            <li>Basic Support</li>
            <li>All Core Features</li>
          </ul>

          <button class="btn">Start Trial</button>
        </div>

        <div class="pricing">
          <h2 class="title">Basic Plan</h2>
          <p class="price">$9.99 /month</p>

          <ul class="features">
            <li>1 GB Storage</li>
            <li>Basic Support</li>
            <li>All Core Features</li>
          </ul>

          <button class="btn">Start Trial</button>
        </div>

        <div class="pricing">
          <h2 class="title">Basic Plan</h2>
          <p class="price">$9.99 /month</p>

          <ul class="features">
            <li>1 GB Storage</li>
            <li>Basic Support</li>
            <li>All Core Features</li>
          </ul>

          <button class="btn">Start Trial</button>
        </div>
      </div>
    </div>
  );
}

export default App;
