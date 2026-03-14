import React, { useContext, useEffect } from "react";
import { CartContext } from "../context/Cartcontext";
import "./karzinka.css";
const Karzinka = () => {
  const { cart, increase, decrease, removeItem, clearCart, totalPrice } = useContext(CartContext);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const handleCheckout = () => {
    if (cart.length > 0) {
      alert("Xaridingiz rasmiylashtirildi! Buyurtmangiz yo'lga chiqdi.");
      clearCart();
      alert("Savat bo'sh! Mahsulot qo'shing.");
    }
  };
  const formatPrice = (num) => {
    return num.toLocaleString('ru-RU');
  };
  return (
    <div className="container karzinka-page">
      <div className="karzinka-header">
        <h2>Savat ({cart.length} mahsulot)</h2>
        {cart.length > 0 && (
          <button className="clear-all-btn" onClick={clearCart}>
            Savatni tozalash
          </button>
        )}
      </div>
      {cart.length === 0 ? (
        <div className="empty-cart">
          <img src="https://uzum.uz/static/img/shopcart.8247a04.png" alt="Bo'sh savat" />
          <h3>Savatda hozircha mahsulot yo'q</h3>
          <p>Bosh sahifadagi to'plamlardan boshlang yoki kerakli mahsulotni qidiruv orqali toping</p>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-list">
            {cart.map((item) => {
              const cleanPrice = parseInt(item.price.toString().replace(/\s/g, ""));
              return (
                <div key={item.id} className="cart-item">
                  <div className="item-main">
                    <img src={item.img} className="cart-img" alt={item.name} />
                    <div className="item-info">
                      <h3 className="item-name">{item.name}</h3>
                      <p className="item-price-unit">{item.price} so'm / dona</p>
                    </div>
                  </div>
                  <div className="item-actions">
                    <div className="quantity-controls">
                      <button className="q-btn" onClick={() => decrease(item.id)}>-</button>
                      <span className="q-num">{item.quantity}</span>
                      <button className="q-btn" onClick={() => increase(item.id)}>+</button>
                    </div>
                    <div className="item-total-price">
                      <b>{formatPrice(cleanPrice * item.quantity)} so'm</b>
                    </div>
                    <button className="delete-icon-btn" onClick={() => removeItem(item.id)}>
                      O'chirish
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="cart-summary">
            <div className="summary-card">
              <h4>Buyurtmangiz</h4>
              <div className="summary-row">
                <span>Mahsulotlar ({cart.length}):</span>
                <span>{formatPrice(totalPrice)} so'm</span>
              </div>
              <div className="summary-row total">
                <span>Jami:</span>
                <span className="final-price">{formatPrice(totalPrice)} so'm</span>
              </div>
              <button className="checkout-btn" onClick={handleCheckout}>
                Xaridni rasmiylashtirish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default Karzinka;