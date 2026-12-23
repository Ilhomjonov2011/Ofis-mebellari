import Tabs from "./Tabs";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Scrollbar, Mousewheel } from "swiper/modules";
import ProductCard from "./ProductCard";
import { tabs, products } from "../data";

export function Slider({ children, per = 3.5 }) {
  return (
    <Swiper
      modules={[Scrollbar, Mousewheel]}
      scrollbar={{ draggable: true }}
      mousewheel={{
        forceToAxis: true,
        sensitivity: 1,
        releaseOnEdges: true,
      }}
      grabCursor={true}
      spaceBetween={24}
      speed={700}
      slidesPerView={1}
      breakpoints={{
        768: { slidesPerView: 2.2 },
        1200: { slidesPerView: per },
      }}
      className="pb-12!"
    >
      {children.map((c, i) => (
        <SwiperSlide key={c.key ?? i}>{c}</SwiperSlide>
      ))}
    </Swiper>
  );
}

export function Products({ title, tag, add, open }) {
  const [tab, setTab] = useState(tabs[0]);

  const list = products.filter(
    (p) => (!tag || p.tags.includes(tag)) && (tab === tabs[0] || p.cat === tab),
  );

  return (
    <section className="wrap py-16">
      <h2 className="mb-12 text-center text-4xl md:text-5xl">{title}</h2>

      <Tabs tabs={tabs} tab={tab} setTab={setTab} />

      {list.length ? (
        <Slider key={tab}>
          {list.map((p) => (
            <ProductCard key={p.id} p={p} add={add} open={open} />
          ))}
        </Slider>
      ) : (
        <p className="text-center text-gray-500">
          Bu bo‘limda hozircha mahsulot yo‘q
        </p>
      )}
    </section>
  );
}
