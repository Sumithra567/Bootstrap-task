import React from "react";
import { Row, Col, Card, Button } from "react-bootstrap";
import headphones from "../assets/headphones.webp";
import OIP from "../assets/OIP.webp";
import laptop from "../assets/laptop.webp";

const products = [
  {
    id: 1,
    title: "Wireless Headphones",
    description: "High-quality sound with noise cancellation.",
    price: "$59.99",
    image: headphones
,
  },
  {
    id: 2,
    title: "Smartphone",
    description: "Latest model with powerful features.",
    price: "$799.99",
   image: OIP
,
  },
  {
    id: 3,
    title: "Laptop",
    description: "Lightweight and high performance.",
    price: "$1200.00",
    image:laptop
,
  },
];

const ProductGrid = () => (
  <Row>
    {products.map((product) => (
      <Col key={product.id} lg={4} md={6} sm={12} className="mb-4 d-flex">
        <Card className="flex-fill">
          <Card.Img variant="top" src={product.image} />
          <Card.Body>
            <Card.Title>{product.title}</Card.Title>
            <Card.Text>{product.description}</Card.Text>
            <Card.Text>
              <strong>{product.price}</strong>
            </Card.Text>
            <Button variant="success" className="w-100">
              Add to Cart
            </Button>
          </Card.Body>
        </Card>
      </Col>
    ))}
  </Row>
);

export default ProductGrid;
