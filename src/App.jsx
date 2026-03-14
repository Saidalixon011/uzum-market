import React from 'react';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/Cartcontext';
import Header from './componets/Header';
import Home from './home/Home';
import Tovar from './tovarlar/Tovar';
import Yurak from './yurak/Yurak';
import Karzinka from './karzinka/Karzinka';
import ProductDetail from './Product/ProductDetail';
import rasm1 from "./assets/cv59lgei4n36ls3tfn7g.jpg";
import rasm2 from "./assets/d4kj3q5sp2tr82i7buo0.jpg";
import rasm3 from "./assets/d5tgsf5v2sjh4k4tth4g.jpg";
import rasm4 from "./assets/d36ip8fiub30vbrukg3g.jpg";
import rasm5 from "./assets/d52fpp0jsv1neacq1p30.jpg";
import rasm6 from "./assets/d6c90uvqkmak8dt7gfi0.jpg";
import rasm7 from "./assets/d2kmq3fiub35i07hd8l0.jpg";
import rasm8 from "./assets/d4ip0v5v2sjnqk4iu400.jpg";
import rasm9 from "./assets/crotjj2jot51rkb2mc70.jpg";
import rasm10 from "./assets/d2oknf34eu2h0tmphfs0.jpg";
import rasm11 from "./assets/cv40qvbvgbkm5ehi81hg.jpg";
import rasm12 from "./assets/Снимок экрана 2026-03-07 103202.png";

const products = [
  { id: 101, img: rasm1, price: "1 121 480", oldPrice: "1 219 000", monthly: "86 345 so'm/oyiga", name: "Oshxona anjomlarining sovg'a to'plami Kukmara №20", rating: 5, reviews: 280, isOriginal: true },
  { id: 102, img: rasm2, price: "46 050", oldPrice: "46 990", monthly: "3 328 so'm/oyiga", name: "Ofis texnikalari uchun qo'g'oz varaqlari Sylvamo Svetotopy", rating: 4.9, reviews: 40656, isOriginal: false },
  { id: 103, img: rasm3, price: "63 350", oldPrice: "65 990", monthly: "4 674 so'm/oyiga", name: "Erkaklar uchun soqoldan keyin krem NIVEA MEN Sensitive", rating: 4.8, reviews: 90, isOriginal: true },
  { id: 104, img: rasm4, price: "18 990", oldPrice: "19 990", monthly: "1 415 so'm/oyiga", name: "Guruch Alanga yuqori sinf", rating: 4.9, reviews: 1270, isOriginal: false },
  { id: 105, img: rasm5, price: "18 990", oldPrice: "19 990", monthly: "1 415 so'm/oyiga", name: "Guruch Alanga yuqori sinf", rating: 4.9, reviews: 1270, isOriginal: false },
  { id: 106, img: rasm6, price: "1 121 480", oldPrice: "1 219 000", monthly: "86 345 so'm/oyiga", name: "Kukmara oshxona to'plami", rating: 5, reviews: 280, isOriginal: true },
  { id: 107, img: rasm7, price: "46 050", oldPrice: "46 990", monthly: "3 328 so'm/oyiga", name: "Ofis qog'ozi", rating: 4.9, reviews: 40656, isOriginal: false },
  { id: 108, img: rasm8, price: "63 350", oldPrice: "65 990", monthly: "4 674 so'm/oyiga", name: "NIVEA MEN krem", rating: 4.8, reviews: 90, isOriginal: true },
  { id: 109, img: rasm9, price: "18 990", oldPrice: "19 990", monthly: "1 415 so'm/oyiga", name: "Guruch UzRice", rating: 4.9, reviews: 1270, isOriginal: false },
  { id: 110, img: rasm10, price: "67 310", oldPrice: "67 990", monthly: "4 815 so'm/oyiga", name: "Gillette Mach3 Ustara", rating: 4.9, reviews: 532, isOriginal: true },
  { id: 111, img: rasm11, price: "67 310", oldPrice: "67 990", monthly: "4 815 so'm/oyiga", name: "Gillette Mach3 Ustara", rating: 4.9, reviews: 532, isOriginal: true },
  { id: 112, img: rasm12, price: "67 310", oldPrice: "67 990", monthly: "4 815 so'm/oyiga", name: "Gillette Mach3 Ustara", rating: 4.9, reviews: 532, isOriginal: true },
];

function App() {
  return (
    <CartProvider>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={
            <>
              <Home />
              <Tovar products={products} />
            </>
          } />
          <Route path='/yurak' element={<Yurak />} />
          <Route path='/karzinka' element={<Karzinka />} />
          <Route path='/product/:id' element={<ProductDetail products={products} />} />
        </Routes>
      </div>
    </CartProvider>
  );
}

export default App;