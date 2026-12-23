import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

// Product image slider
function Fade({ images = [], alt }) {
  return (
    <Swiper
      nested
      modules={[Navigation, Pagination]}
      speed={250}
      loop={images.length > 1}
      grabCursor={true}
      allowTouchMove={true}
      simulateTouch={true}
      threshold={3}
      touchRatio={1.3}
      resistance={true}
      resistanceRatio={0.65}
      navigation={images.length > 1}
      pagination={{
        clickable: true,
        enabled: images.length > 1,
      }}
      className="product-fade"
    >
      {images.map((src, index) => (
        <SwiperSlide key={src}>
          <img
            src={src}
            alt={`${alt} - ${index + 1}`}
            draggable="false"
            className="aspect-4/3 w-full select-none object-cover"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default function ProductCard({ p, add, open }) {
  return (
    <article>
      <div className="group relative overflow-hidden rounded-2xl bg-[#f3f3f3]">
        <Fade images={p.images} alt={p.title} />

        {/* Product labels */}
        <div className="absolute right-3 top-3 z-10 flex gap-2 text-xs font-medium">
          {p.tags.map((t) => (
            <span
              key={t}
              className={
                "rounded-md px-2 py-1 " +
                (t === "YANGI"
                  ? "bg-emerald-400 text-white"
                  : "bg-white text-brand")
              }
            >
              {t}
            </span>
          ))}

          <span className="rounded-md bg-white px-2 py-1 text-emerald-600">
            • MAVJUD
          </span>
        </div>
      </div>

      {/* Category and ID */}
      <p className="mt-3 flex justify-between text-sm text-gray-600">
        <span>{p.cat}</span>
        <span>ID:{p.id}</span>
      </p>

      {/* Product name */}
      <h3 className="mb-4 mt-1 truncate text-lg">{p.title}</h3>

      {/* Country */}
      <p className="flex text-sm text-gray-600">
        Davlati
        <i className="mx-1 flex-1 border-b border-dotted" />
        {p.country}
      </p>

      {/* Price */}
      <p className="my-3 text-sm">
        Narx:
        <b className="text-lg font-normal"> {p.price} so'm</b>
      </p>

      {/* Buttons */}
      <div className="flex gap-2">
        <button
          onClick={open}
          className="btn flex-1 bg-brand text-sm text-white"
        >
          Buyurtma berish
        </button>

        <button
          onClick={() => add(p)}
          aria-label="Savatga qo'shish"
          className="btn group/b border border-brand"
        >
          <img
            src="/svg/shopping-bag.svg"
            alt=""
            className="size-5 brightness-0 group-hover/b:invert"
          />
        </button>
      </div>
    </article>
  );
}