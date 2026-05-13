import { useEffect, useState } from "react";
import { Col, Container, Row, Button } from "react-bootstrap";
import { useParams } from "react-router-dom";  
import Productscard from "../../Components/Products/Productscard";

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState("all");

const { gender } = useParams();

  useEffect(() => {
  
    fetch("http://127.0.0.1:8000/api/products/")
      .then((res) => res.json())
      .then((data) => {
        
        setProducts(data);

      
        const uniqueCategories = [...new Set(data.map((p) => p.category))];
        setCategories(uniqueCategories);

  
        if (gender === "men") {
          setSelectedCat("men");
        } else if (gender === "women") {
          setSelectedCat("women");
        } else {
          setSelectedCat("all");
        }
      })
      .catch((err) => console.error("Error fetching products:", err));
  }, [gender]);


  const filteredProducts = products.filter((p) => {
    if (selectedCat === "all") return true;
    if (selectedCat === "men") return p.category === "men" ;
    if (selectedCat === "women") return p.category === "women";
    return p.category === selectedCat;
  });

  return (
    <Container fluid>
      <Row className="my-3">
        <Col xs={12}>
          <div className="d-flex gap-2 flex-wrap">
            <Button
              variant={selectedCat === "all" ? "primary" : "outline-primary"}
              onClick={() => setSelectedCat("all")}
            >
              All
            </Button>
            <Button
              variant={selectedCat === "men" ? "primary" : "outline-primary"}
              onClick={() => setSelectedCat("men")}
            >
              Men
            </Button>
            <Button
              variant={selectedCat === "women" ? "primary" : "outline-primary"}
              onClick={() => setSelectedCat("women")}
            >
              Women
            </Button>

            {categories.map((cat) => (
              <Button
                key={cat}
                variant={selectedCat === cat ? "primary" : "outline-primary"}
                onClick={() => setSelectedCat(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>
        </Col>
      </Row>

      <Row className="g-3">
        {filteredProducts.map((product) => (
          <Col lg={3} md={6} sm={12} key={product.id}>
            <Productscard product={product} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}
