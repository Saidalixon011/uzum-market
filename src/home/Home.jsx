import "./home.css";
import React, { useState, useEffect, useCallback } from "react";
import rasm1 from "../assets/rasm.png";
import rasm2 from "../assets/rasm 2.png";
import rasm3 from "../assets/rasm 3.png";
import rasm4 from "../assets/rasm 4.png";
import rasm5 from "../assets/Снимок экрана 2026-03-05 160538.png";

const images = [rasm1, rasm2, rasm3, rasm4, rasm5];

const Home = () => {
    const [current, setCurrent] = useState(0);
    const nextSlide = useCallback(() => {
        setCurrent((prev) => (prev + 1) % images.length);
    }, []);

    const prevSlide = () => {
        setCurrent((prev) => (prev - 1 + images.length) % images.length);
    };
    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 4000);
        return () => clearInterval(interval);
    }, [nextSlide]);

    return (
        <div className="home container">
            <div className="slider">
                <button className="arrow left" onClick={prevSlide}>❮</button>
                <img
                    src={images[current]}
                    alt="Uzum Banner"
                    className="slider-img"
                />
                <button className="arrow right" onClick={nextSlide}>❯</button>
                
                <div className="slider-dots">
                    {images.map((_, index) => (
                        <div 
                            key={index} 
                            className={`dot ${index === current ? "active" : ""}`}
                            onClick={() => setCurrent(index)}
                        ></div>
                    ))}
                </div>
            </div>
            <div className="home-categories">
                <a href="https://uzum.uz/uz/category/bolalar-tovarlari-10004" target="_blank" rel="noreferrer" className="cat-card">
                    <span className="cat-icon">🧸</span>
                    <span className="cat-title">Onalar va bolalar uchun</span>
                </a>

                <a href="https://uzum.uz/uz/category/arzon-narxlar-14444" target="_blank" rel="noreferrer" className="cat-card">
                    <span className="cat-icon">✅</span>
                    <span className="cat-title">Arzon narxlar kafolati</span>
                </a>

                <a href="https://uzum.uz/uz/category/kiyim-10001" target="_blank" rel="noreferrer" className="cat-card">
                    <span className="cat-icon">👕</span>
                    <span className="cat-title">Zamonaviy bozor</span>
                </a>

                <a href="https://uzum.uz/uz/category/8-mart-sovgalari-14500" target="_blank" rel="noreferrer" className="cat-card">
                    <span className="cat-icon">🌸</span>
                    <span className="cat-title">8-mart sovgalari</span>
                </a>
            </div>
        </div>
    );
};

export default Home;