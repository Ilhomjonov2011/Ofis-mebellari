import { useState, useRef, useLayoutEffect } from "react";

export default function Tabs({ tabs, tab, setTab }) {
  const refs = useRef({});
  const [box, setBox] = useState({ left: 0, width: 0 });
  // Tanlangan tugmaning joyi va kengligini o'lchaymiz, qora fon shu yerga suriladi
  useLayoutEffect(() => {
    const el = refs.current[tab];
    const move = () => setBox({ left: el.offsetLeft, width: el.offsetWidth });
    const watch = new ResizeObserver(move);
    move();
    watch.observe(el);
    return () => watch.disconnect();
  }, [tab]);
  return (
    <div className="mx-auto mb-10 w-fit max-w-full overflow-x-auto rounded-xl bg-[#f5f5f5] p-1">
      <div className="relative flex">
        <span
          className="absolute inset-y-0 rounded-lg bg-[#4d4d4d] transition-all duration-500 ease-out"
          style={box}
        />
        {tabs.map((t) => (
          <button
            key={t}
            ref={(el) => {
              refs.current[t] = el;
            }}
            onClick={() => setTab(t)}
            className={
              "relative shrink-0 cursor-pointer px-5 py-3 transition duration-500 active:scale-95 " +
              (t === tab ? "text-white" : "text-gray-700")
            }
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
