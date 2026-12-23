import "swiper/css/effect-fade";
import { useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import "./styles/index.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import { Catalog, Cart, Info } from "./pages/Pages";

function App() {
  const [cart, setCart] = useState([]);
  const [order, setOrder] = useState(false);
  const add = (p) => setCart((c) => [...c, p]);
  const remove = (i) => setCart((c) => c.filter((_, n) => n !== i));
  const open = () => setOrder(true);
  return (
    <BrowserRouter>
      <Header count={cart.length} open={open} />
      <Routes>
        <Route path="/" element={<Home add={add} open={open} />} />
        <Route path="/katalog" element={<Catalog add={add} open={open} />} />
        <Route
          path="/savat"
          element={<Cart cart={cart} remove={remove} open={open} />}
        />
        <Route path="*" element={<Info />} />
      </Routes>
      <Footer open={open} />
      {order && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4"
          onClick={() => setOrder(false)}
        >
          <form
            className="grid w-full max-w-md gap-4 rounded-2xl bg-white p-8"
            onClick={(e) => e.stopPropagation()}
            onSubmit={(e) => {
              e.preventDefault();
              e.currentTarget.innerHTML =
                "<p>Rahmat! (Demo: so‘rov yuborilmaydi)</p>";
            }}
          >
            <h3 className="text-2xl">Qo‘ng‘iroqqa buyurtma</h3>
            <input
              required
              type="tel"
              placeholder="+998 (99) 999-99-99"
              className="rounded-lg border p-4"
            />
            <button className="btn bg-brand text-white">Yuborish</button>
          </form>
        </div>
      )}
    </BrowserRouter>
  );
}
createRoot(document.getElementById("root")).render(<App />);