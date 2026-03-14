import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CartContext } from "../context/Cartcontext";
import { FaPlus, FaMinus, FaArrowLeft } from "react-icons/fa";

const ProductDetail = ({ products }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, decrease, cart } = useContext(CartContext);

  const product = products.find((item) => item.id === parseInt(id));
  const cartItem = cart.find((item) => item.id === product?.id);

  if (!product) return <div className="container"><h2>Mahsulot topilmadi!</h2></div>;

  return (
    <div className="container" style={{ padding: "40px 20px" }}>
      <button onClick={() => navigate(-1)} style={{ cursor: "pointer", border: "none", background: "#eee", padding: "10px 20px", borderRadius: "8px", marginBottom: "30px", display: "flex", alignItems: "center", gap: "8px" }}>
        <FaArrowLeft /> Orqaga qaytish
      </button>
      <div style={{ display: "flex", gap: "50px", alignItems: "center", flexWrap: "nowrap" }}>
        <div style={{ 
          flex: "0 0 300px",
          height: "300px",
          background: "#f4f5f5", 
          borderRadius: "15px", 
          padding: "15px", 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "center",
          overflow: "hidden" 
        }}>
          <img 
            src={product.img} 
            alt={product.name} 
            style={{ 
              maxWidth: "100%",
              maxHeight: "100%", 
              borderRadius: "10px",
              objectFit: "contain"
            }} 
          />
        </div>
        <div style={{ flex: "1" }}>
          <h1 style={{ fontSize: "28px", marginBottom: "15px", color: "#1f1f26" }}>{product.name}</h1>
          
          <div style={{ marginBottom: "20px" }}>
            <p style={{ fontSize: "18px", color: "gray", textDecoration: "line-through", margin: "0 0 5px 0" }}>{product.oldPrice} so'm</p>
            <p style={{ fontSize: "36px", fontWeight: "bold", color: "#1f1f26", margin: 0 }}>{product.price} so'm</p>
          </div>

          <div style={{ background: "#ffff00", padding: "6px 18px", display: "inline-block", borderRadius: "8px", margin: "0 0 25px 0", fontWeight: "bold" }}>
            {product.monthly}
          </div>

          <div style={{ marginTop: "10px" }}>
            {cartItem ? (
              <div style={{ display: "flex", alignItems: "center", gap: "25px", border: "2px solid #7000ff", width: "fit-content", padding: "12px 28px", borderRadius: "35px" }}>
                <button style={{ border: "none", background: "none", cursor: "pointer", display: "flex" }} onClick={() => decrease(product.id)}><FaMinus color="#7000ff" size={16} /></button>
                <span style={{ fontSize: "22px", fontWeight: "bold", color: "#1f1f26" }}>{cartItem.quantity}</span>
                <button style={{ border: "none", background: "none", cursor: "pointer", display: "flex" }} onClick={() => addToCart(product)}><FaPlus color="#7000ff" size={16} /></button>
              </div>
            ) : (
              <button 
                onClick={() => addToCart(product)}
                style={{ background: "#7000ff", color: "white", border: "none", padding: "18px 60px", borderRadius: "35px", fontSize: "18px", fontWeight: "bold", cursor: "pointer", transition: "background 0.3s" }}
                onMouseOver={(e) => e.target.style.background = "#5a00cc"}
                onMouseOut={(e) => e.target.style.background = "#7000ff"}
              >
                Savatga qo'shish
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;