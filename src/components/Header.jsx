import Drawer from "./Drawer";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { menu, slug } from "../data";

export default function Header({ count, open }) {
  const [banner, setBanner] = useState(true);
  const [search, setSearch] = useState(false);
  const [pages, setPages] = useState(false);
  const go = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    setSearch(false);
    go("/katalog?q=" + encodeURIComponent(e.target.q.value));
  };

  return (
    <header>
      {banner && (
        <div className="relative flex max-md:hidden items-center justify-center gap-6 overflow-hidden bg-brand px-16 py-4 text-white">
          <img
            src="/img/percent-sign-inside-the-cub.png"
            className="absolute left-40 h-20 max-md:hidden"
            alt=""
          />
          <b className="text-sm md:text-2xl">
            02.04.2024 gacha barcha divanlarga 15% chegirma!
          </b>
          <Link to="/aksiya" className="btn bg-white py-2! text-black">
            Batafsil
          </Link>
          <button
            onClick={() => setBanner(false)}
            className="absolute right-6 top-1/2 -translate-y-1/2 cursor-pointer text-3xl"
            aria-label="Yopish"
          >
            ×
          </button>
        </div>
      )}

      {/* MOBILE HEADER */}
      <div className="flex items-center gap-2 bg-[#f5f5f5] px-4 py-5 md:hidden">
        <Link
          to="/"
          className="mr-auto whitespace-nowrap text-xl font-bold max-[520px]:text-base max-[400px]:text-sm"
        >
          OFIS <span className="text-brand">MEBELLARI</span>
        </Link>

        <a
          href="tel:+998999999999"
          aria-label="Qo'ng'iroq"
          className="grid size-11 cursor-pointer place-items-center rounded-lg border border-gray-300"
        >
          <img
            src="/svg/telephone-icon.svg"
            alt=""
            className="size-5 brightness-0"
          />
        </a>

        <button
          onClick={() => setSearch(true)}
          aria-label="Qidirish"
          className="grid size-11 cursor-pointer place-items-center rounded-lg border border-gray-300"
        >
          <img
            src="/svg/search-icon.svg"
            alt=""
            className="size-5 brightness-0"
          />
        </button>

        <Link
          to="/savat"
          aria-label="Savat"
          className="relative grid size-11 cursor-pointer place-items-center rounded-lg border border-gray-300"
        >
          <img
            src="/svg/shopping-bag.svg"
            alt=""
            className="size-5 brightness-0"
          />
          <b className="absolute -right-2 -top-2 rounded-full bg-brand px-1.5 text-xs text-white">
            {count}
          </b>
        </Link>

        <button
          onClick={() => setPages(true)}
          aria-label="Menyu"
          className="grid size-11 cursor-pointer place-items-center rounded-lg border border-gray-300 border-brand! bg-brand text-xl text-white"
        >
          ☰
        </button>
      </div>

      {/* DESKTOP MAIN HEADER */}
      <div className="bg-[#f5f5f5] max-md:hidden">
        <div className="wrap flex items-center justify-between gap-4 whitespace-nowrap py-5">
          <Link to="/" className="text-3xl font-bold leading-none">
            OFIS
            <br />
            <span className="text-brand">MEBELLARI</span>
          </Link>

          <nav className="flex gap-6 text-base text-gray-700 max-xl:hidden">
            {menu.map((m) => (
              <Link
                key={m}
                to={slug(m)}
                className="transition hover:text-brand"
              >
                {m}
              </Link>
            ))}
          </nav>

          <span className="text-base text-gray-700 max-2xl:hidden">
            Toshkent, Olmaliq K: No312
          </span>

          <div className="max-md:hidden">
            <a href="tel:+998999999999" className="text-xl font-medium">
              +998 (99) 999 99-99
            </a>
            <p className="text-sm text-gray-600">
              du - shan: 9:00dan 18:00gacha
            </p>
          </div>

          <button
            onClick={open}
            className="btn bg-[#333] px-8! py-4! text-base text-white"
          >
            Qo'ng'iroqqa buyurtma
          </button>
        </div>
      </div>

      {/* CATEGORY NAVIGATION */}
      <div className="relative z-20 h-0 max-md:hidden">
        <div className="wrap flex items-center gap-10 pt-5 text-white">
          <button
            onClick={() => setPages(true)}
            className="btn bg-brand px-7! py-4! text-lg"
          >
            ☰ Sahifalar
          </button>

          {[
            ["Boshqaruvchi kabineti", "Boshqaruvchilar uchun"],
            ["Xodimlar uchun mebel", "Xodimlar uchun"],
            ["Ofis stullari", "Boshqa"],
            ["Ofis divani", "Ofis divanlari"],
            ["Qabul qilish stollari", "Qabul qilish stollari"],
          ].map(([n, c]) => (
            <Link
              key={n}
              to={"/katalog?cat=" + c}
              className="rounded px-1 py-1 text-lg mix-blend-difference"
            >
              {n}
            </Link>
          ))}

          <button
            onClick={() => setSearch(true)}
            aria-label="Qidirish"
            className="btn ml-auto border border-white bg-black/30 px-4!"
          >
            <img
              src="/svg/search-icon.svg"
              alt=""
              className="size-6 brightness-0 invert"
            />
          </button>

          <Link
            to="/savat"
            className="btn relative -ml-6! border border-white bg-black/30 px-4!"
          >
            <img
              src="/svg/shopping-bag.svg"
              alt=""
              className="size-6 brightness-0 invert"
            />
            <b className="absolute -right-2 -top-2 rounded-full bg-brand px-2 text-sm">
              {count}
            </b>
          </Link>
        </div>
      </div>

      {/* SEARCH */}
      {search && (
        <div
          className="fixed inset-0 z-50 bg-black/70 p-4 pt-48"
          onClick={() => setSearch(false)}
        >
          <form
            onSubmit={submit}
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex max-w-xl rounded-xl bg-white p-2"
          >
            <input
              autoFocus
              name="q"
              placeholder="Nimani qidiramiz?"
              className="flex-1 px-4 py-2 outline-none"
            />
            <button className="btn py-2! text-2xl">⌕</button>
          </form>
        </div>
      )}

      <Drawer open={pages} close={() => setPages(false)} />
    </header>
  );
}