import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/Cartcontext";
import { FaHeart, FaRegHeart, FaPlus, FaMinus } from "react-icons/fa";
import { IoChevronForward } from "react-icons/io5";
import { BsBagPlus } from "react-icons/bs";
import "./tovar.css";

const Tovar = ({ products }) => {
  const { addToCart, decrease, toggleFavorite, favorites, cart } = useContext(CartContext);
  const navigate = useNavigate();
  const isFavorite = (id) => favorites.some((item) => item.id === id);
  const getCartItem = (id) => cart.find((item) => item.id === id);

  return (
    <section className="tovar-section">
      <div className="container">
        <h2 className="tovar-title">
          Mashhur <IoChevronForward className="arrow-icon" />
        </h2>
        <div className="tovar-grid">
          {products.map((product) => {
            const cartItem = getCartItem(product.id);
            return (
              <div 
                key={product.id} 
                className="tovar-card"
                onClick={() => navigate(`/product/${product.id}`)}
                style={{ cursor: "pointer" }}
              >
                <div className="tovar-img-wrapper">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="tovar-img"
                  />
                  <button
                    className={`favorite-btn ${isFavorite(product.id) ? "favorited" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(product);
                    }}
                  >
                    {isFavorite(product.id) ? <FaHeart color="#7000ff" /> : <FaRegHeart />}
                  </button>
                  {product.isOriginal && <span className="original-label">ORIGINAL</span>}
                </div>

                <div className="tovar-info">
                  <div className="price-row">
                    <span className="price">{product.price} so'm</span>
                    {product.oldPrice && <span className="old-price">{product.oldPrice}</span>}
                  </div>
                  <div className="monthly">{product.monthly}</div>
                  <div className="name">{product.name}</div>
                  <div className="rating">
                    <span>⭐ {product.rating}</span>
                    <span className="reviews">({product.reviews} sharh)</span>
                  </div>
                </div>
                <div className="cart-controls-wrapper" onClick={(e) => e.stopPropagation()}>
                  {cartItem ? (
                    <div className="plus-minus-control">
                      <button
                        className="control-btn"
                        onClick={() => decrease(product.id)}
                      >
                        <FaMinus />
                      </button>
                      <span className="count">{cartItem.quantity}</span>
                      <button
                        className="control-btn"
                        onClick={() => addToCart(product)}
                      >
                        <FaPlus />
                      </button>
                    </div>
                  ) : (
                    <button
                      className="add-btn-circle"
                      onClick={() => addToCart(product)}
                    >
                      <BsBagPlus size={22} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Tovar;