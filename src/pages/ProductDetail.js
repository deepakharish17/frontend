import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {toast} from 'react-toastify';

export default function   ProductDetail({ cartItems, setCartItems }) {
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const { id } = useParams();

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/products/${id}`)
      .then((res) => res.json())
      .then((res) => setProduct(res.product))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  function addToCart() {
    const itemExist=cartItems.find((item)=>item.product._id == product._id)
    if(!itemExist){
      const newItem={product,qty};
        setCartItems([...cartItems,newItem]);
        toast.success("Cart Item Added Successfully!")
    }
        
      }


  function increaseQty() {
    if (Number(product.stock) === qty) return;
    setQty((state) => state + 1);
  }

  function decreaseQty() {
    if (qty > 1) setQty((state) => state - 1);
  }

  if (!product) {
    return <h3 className="text-center mt-5">Loading product...</h3>;
  }

  return (
    <div className="container container-fluid">
      <div className="row d-flex justify-content-around">
        <div className="col-12 col-lg-5 img-fluid" id="product_image">
          <img
            src={product.images[0].image || "/images/default.jpg"}
            alt={product.name}
            height="500"
            width="500"
          />
        </div>

        <div className="col-12 col-lg-5 mt-5">
          <h3>{product.name}</h3>
          <p id="product_id">Product #{product._id}</p>

          <div className="rating-outer">
            <div
              className="rating-inner"
              style={{ width: `${(product.ratings / 5) * 100}%` }}
            />
          </div>

          <p id="product_price">₹{product.price}</p>

          <div className="stockCounter d-inline">
            <span className="btn btn-danger minus" onClick={decreaseQty}>
              -
            </span>

            <input
              type="number"
              className="form-control count d-inline"
              value={qty}
              readOnly
            />

            <span className="btn btn-primary plus" onClick={increaseQty}>
              +
            </span>
          </div>

          <button
            type="button"
            onClick={addToCart}
            disabled={Number(product.stock) === 0}
            id="cart_btn"
            className="btn btn-primary d-inline ml-4"
          >
            Add to Cart
          </button>

          <p>
            Status:
            <span
              className={
                Number(product.stock) > 0 ? "greenColor" : "redColor"
              }
            >
              {Number(product.stock) > 0 ? " In Stock" : " Out of Stock"}
            </span>
          </p>

          <h4>Description:</h4>
          <p>{product.description}</p>

          <p>
            Sold by: <strong>{product.seller}</strong>
          </p>
        </div>
      </div>
    </div>
  );
}

