import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import NavigationBar from "./components/NavigationBar";
import LoginForm from "./components/LoginForm";
import ProductGrid from "./components/ProductGrid";

function App() {
  return (
    <>
      {/* Task 1: Responsive Navbar */}
      <NavigationBar />

      <Container className="mt-4">
        {/* Task 2: Grid Layout */}
        <h2 className="mb-3">Responsive Grid Layout</h2>
        <Row>
          <Col lg={4} md={6} sm={12} className="mb-3">
            <div className="p-3 bg-light border text-center">Column 1 Content</div>
          </Col>
          <Col lg={4} md={6} sm={12} className="mb-3">
            <div className="p-3 bg-light border text-center">Column 2 Content</div>
          </Col>
          <Col lg={4} md={6} sm={12} className="mb-3">
            <div className="p-3 bg-light border text-center">Column 3 Content</div>
          </Col>
        </Row>

        {/* Task 3: Responsive Login Form */}
        <h2 className="mt-5 mb-3">Login Form</h2>
        <Row className="justify-content-center">
          <Col xs={12} md={6} lg={4}>
            <LoginForm />
          </Col>
        </Row>

        {/* Task 4: Responsive Product Cards */}
        <h2 className="mt-5 mb-3">Products</h2>
        <ProductGrid />
      </Container>
    </>
  );
}

export default App;
