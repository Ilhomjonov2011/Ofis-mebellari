import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, EffectFade } from "swiper/modules";

const arrow =
  "absolute top-1/2 z-10 size-9 -translate-y-1/2 cursor-pointer rounded-md bg-black text-white transition opacity-0 group-hover:opacity-100 focus:opacity-100 max-md:opacity-100";

// Bir nechta rasm: silliq almashish
function Fade({ images = [], alt }) {
  return (
    <Swiper
      nested
      modules={[Navigation, Pagination, EffectFade]}
      effect="fade"
      fadeEffect={{ crossFade: true }}
      speed={800}
      loop={images.length > 1}
      grabCursor={true}
      navigation={images.length > 1}
      pagination={{ clickable: true }}
      className="product-fade"
    >
      {images.map((src, index) => (
        <SwiperSlide key={src}>
          <img
            src={src}
            alt={`${alt} - ${index + 1}`}
            className="aspect-4/3 w-full object-cover transition-transform duration-700 group-hover:scale-110"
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

        <div className="absolute right-3 top-3 z-10 flex gap-2 text-xs font-medium">
          {p.tags.map((t) => (
            <span
              key={t}
              className={`rounded-md px-2 py-1 ${
                t === "YANGI"
                  ? "bg-emerald-400 text-white"
                  : "bg-white text-brand"
              }`}
            >
              {t}
            </span>
          ))}

          <span className="rounded-md bg-white px-2 py-1 text-emerald-600">
            • MAVJUD
          </span>
        </div>
      </div>

      <p className="mt-3 flex justify-between text-sm text-gray-600">
        <span>{p.cat}</span>
        <span>ID:{p.id}</span>
      </p>

      <h3 className="mb-4 mt-1 truncate text-lg">{p.title}</h3>

      <p className="flex text-sm text-gray-600">
        Davlati
        <i className="mx-1 flex-1 border-b border-dotted" />
        {p.country}
      </p>

      <p className="my-3 text-sm">
        Narx: <b className="text-lg font-normal">{p.price} so'm</b>
      </p>

      <div className="flex gap-2">
        <button
          onClick={open}
          className="btn flex-1 bg-[#ae0612] text-sm text-white"
        >
          Buyurtma berish
        </button>

        <button
          onClick={() => add(p)}
          aria-label="Savatga qo'shish"
          className="btn group/b border border-[#ae0612]"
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