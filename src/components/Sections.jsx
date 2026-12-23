import Tabs from "./Tabs";
import { useState } from "react";
import ProductCard from "./ProductCard";
import { tabs, products } from "../data";

export function Slider({ children, per = 3.5 }) {
  return (
    <div
      className="product-scroll flex gap-6 overflow-x-auto overflow-y-hidden pb-6"
      style={{
        "--desktop-basis": `calc((100% - ${24 * (per - 1)}px) / ${per})`,
      }}
    >
      {children.map((child, index) => (
        <div key={child.key ?? index} className="product-scroll-item">
          {child}
        </div>
      ))}
    </div>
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