import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/Cartcontext";

import uzFlag from "../assets/Снимок экрана 2026-03-14 162150.png"; 

import {
  FaShoppingBag,
  FaUser,
  FaHeart,
  FaMapMarkerAlt,
  FaSearch,
  FaFire,
  FaEllipsisH,
  FaTimes
} from "react-icons/fa";
import { GiClothes, GiLipstick, GiSofa } from "react-icons/gi";
import { MdSmartphone, MdTravelExplore } from "react-icons/md";
import { FaMosque } from "react-icons/fa6";
import "./header.css";
const Header = () => {
  const { cart, favorites } = useContext(CartContext);
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const favCount = favorites.length;

  const handleGetCode = (e) => {
    e.preventDefault();
    if (phoneNumber.length >= 9) {
      const randomCode = Math.floor(1000 + Math.random() * 9000);
      alert(`Tasdiqlash kodi: ${randomCode}`);
      setStep(2);
    } else {
      alert("Telefon raqamingizni to'liq kiriting!");
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    alert("Tizimga muvaffaqiyatli kirdingiz!");
    setIsModalOpen(false);
    setStep(1);
    setPhoneNumber("");
    setVerificationCode("");
  };

  return (
    <header className="header">
      <div className="topbar">
        <div className="container topbar-wrapper">
          <div className="location">
            <FaMapMarkerAlt /> <span>Samarqand</span>
          </div>
          <div className="top-links">
            <span>Sotuvchi bo'lish</span>
            <span>Savol-javob</span>
            {/* Bayroq qo'shilgan joy */}
            <span className="lang-selector">
              <img src={uzFlag} alt="UZ" className="flag-icon" /> O'zbekcha
            </span>
          </div>
        </div>
      </div>
      
      <div className="main-header container">
        <div className="logo" onClick={() => navigate("/")}>
          <div className="logo-icon">U</div>
          <span className="logo-text">uzum market</span>
        </div>

        <button className="catalog-btn">☰ Katalog</button>

        <div className="search-box">
          <input type="text" placeholder="Mahsulotlar va turkumlar izlash" />
          <button className="search-btn"><FaSearch /></button>
        </div>

        <div className="actions">
          <div className="action-item" onClick={() => setIsModalOpen(true)}>
            <FaUser />
            <span>Kirish</span>
          </div>
          <div className="action-item" onClick={() => navigate("/yurak")}>
            <div className="icon-wrapper">
              <FaHeart color={favCount > 0 ? "#7000ff" : "currentColor"} />
              {favCount > 0 && <span className="cart-badge">{favCount}</span>}
            </div>
            <span>Saralangan</span>
          </div>
          <div className="action-item" onClick={() => navigate("/karzinka")}>
            <div className="icon-wrapper">
              <FaShoppingBag />
              {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
            </div>
            <span>Savat</span>
          </div>
        </div>
      </div>

      <nav className="categories-nav">
        <div className="categories container">
          <a href="https://uzum.uz/uz/category/hafta-tovarlari-13158" target="_blank" rel="noreferrer" className="cat-link">
            <FaFire className="icon-fire" /> Hafta tovarlari
          </a>
          <a href="https://uzum.uz/uz/category/kiyim-10001" target="_blank" rel="noreferrer" className="cat-link">
            <GiClothes /> Kiyim
          </a>
          <a href="https://uzum.uz/uz/category/gozallik-10010" target="_blank" rel="noreferrer" className="cat-link">
            <GiLipstick /> Go'zallik
          </a>
          <a href="https://uzum.uz/uz/category/smartfonlar-va-telefonlar-10020" target="_blank" rel="noreferrer" className="cat-link">
            <MdSmartphone /> Smartfonlar
          </a>
          <a href="https://uzum.uz/uz/category/ramazon-tovarlari-14545" target="_blank" rel="noreferrer" className="cat-link">
            <FaMosque /> Ramazon
          </a>
          <a href="https://uzum.uz/uz/category/mebel-10103" target="_blank" rel="noreferrer" className="cat-link">
            <GiSofa /> Mebel
          </a>
          <a href="https://uzum.uz/uz/category/turizm-va-dam-olish-10086" target="_blank" rel="noreferrer" className="cat-link">
            <MdTravelExplore /> Turizm
          </a>
          <a href="https://uzum.uz/uz/category/all" target="_blank" rel="noreferrer" className="cat-link">
            <FaEllipsisH /> Yana
          </a>
        </div>
      </nav>

      {/* Modal qismi o'zgarishsiz qoladi */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setIsModalOpen(false)}><FaTimes /></button>
            {step === 1 ? (
              <form onSubmit={handleGetCode} className="auth-form">
                <h3>Kirish</h3>
                <p>Telefon raqamingizni kiriting</p>
                <div className="input-group">
                  <span className="prefix">+998</span>
                  <input type="tel" placeholder="00 000 00 00" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} required autoFocus />
                </div>
                <button type="submit" className="auth-btn">Kodni olish</button>
              </form>
            ) : (
              <form onSubmit={handleLogin} className="auth-form">
                <h3>Tasdiqlash</h3>
                <p>Kodni +998 {phoneNumber} raqamiga yubordik</p>
                <input type="text" className="code-input" placeholder="0 0 0 0" maxLength="4" value={verificationCode} onChange={(e) => setVerificationCode(e.target.value)} required autoFocus />
                <button type="submit" className="auth-btn">Kirish</button>
                <span className="resend-link" onClick={() => setStep(1)}>Raqamni tahrirlash</span>
              </form>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;