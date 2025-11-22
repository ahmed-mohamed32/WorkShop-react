import { useEffect, useState } from "react";
import "./Home.css";
import { toast, ToastContainer } from "react-toastify";
import { Link } from "react-router-dom";
import BannerSlider from "../components/bannerSilde"; // ← صح حسب اسم الملف

export function Home({ addToCart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setProducts(data));
  }, []);

  function handleAdd() {
    addToCart();
    toast.success("Added Successfully");
  }

  return (
    <>
      <ToastContainer position="bottom-right" autoClose={2000} />
      <BannerSlider />

      <div className="product-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <Link to={`/product/${p.id}`}>
              <img src={p.image} alt={p.description} />
              <h2>{p.title}</h2>
              <p className="price">${p.price}</p>
            </Link>

            <button onClick={handleAdd} className="add-btn">
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
