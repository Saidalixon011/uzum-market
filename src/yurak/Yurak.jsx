import React, { useContext } from "react";
import { CartContext } from "../context/Cartcontext";
import { useNavigate } from "react-router-dom";
import { FaHeart, FaShoppingBag } from "react-icons/fa";
import "./yurak.css";
const Yurak = () => {
  const { favorites, toggleFavorite, addToCart } = useContext(CartContext);
  const navigate = useNavigate();
  return (
    <div className="yurak-page container">
      <div className="yurak-header">
        <h2>Istaklarim <span>{favorites.length} mahsulot</span></h2>
      </div>

      {favorites.length === 0 ? (
        <div className="empty-favorites">
          <div className="empty-icon">❤️</div>
          <h3>Sizga yoqqanini qo'shing</h3>
          <p>Bosh sahifaga o'ting va mahsulotdagi yurakchani bosing</p>
          <button onClick={() => navigate("/")} className="go-home-btn">
            Asosiy sahifaga o'tish
          </button>
        </div>
      ) : (
        <div className="tovar-grid">
          {favorites.map((product) => (
            <div key={product.id} className="tovar-card">
              <div className="tovar-img-wrapper">
                <img src={product.img} alt={product.name} className="tovar-img" />
                <button 
                  className="favorite-btn active" 
                  onClick={() => toggleFavorite(product)}
                >
                  <FaHeart />
                </button>
              </div>
              
              <div className="tovar-info">
                <div className="tovar-name">{product.name}</div>
                <div className="tovar-price-box">
                  <span className="current-price">{product.price.toLocaleString()} so'm</span>
                </div>
                
                <button 
                  className="add-to-cart-btn" 
                  onClick={() => { 
                    addToCart(product); 
                    navigate("/karzinka"); 
                  }}
                >
                  <FaShoppingBag /> Savatga qo'shish
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Yurak;