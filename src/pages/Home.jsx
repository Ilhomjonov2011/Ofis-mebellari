import About from '../components/About'
import {Link} from 'react-router-dom'
import {Swiper,SwiperSlide} from 'swiper/react'
import {Pagination,Autoplay,EffectFade,Navigation} from 'swiper/modules'
import {Products,Slider} from '../components/Sections'
import {categories,news,reviews} from '../data'
const Head=({title,to,label})=><div className="mb-14 flex flex-wrap items-center justify-between gap-4"><h2 className="text-4xl md:text-5xl">{title}</h2><Link to={to} className="btn border">{label}</Link></div>
export default function Home({add,open}){
  return <main>
    <Swiper navigation modules={[Navigation,Pagination,Autoplay,EffectFade]} effect="fade" fadeEffect={{crossFade:true}} speed={1500} allowTouchMove={false} pagination={{clickable:true}} autoplay={{delay:4500,disableOnInteraction:false}} loop>
      {['bg4.jpg','bg.jpg','bg1.jpg','bg2.jpg','bg3.jpg'].map(n=><SwiperSlide key={n}>
        <div className="flex h-[max(560px,88vh)] items-end justify-between gap-6 bg-cover bg-center px-6 pb-20 text-white" style={{backgroundImage:`linear-gradient(#0006,#0006),url(/img/homepage-hero-${n})`}}>
          <div><h1 className="max-w-2xl text-5xl md:text-6xl">Ofis mebellari Toshkentda</h1><button onClick={open} className="btn mt-14 bg-brand">Dizayn loyihasiga buyurtma berish</button></div>
          <div className="max-w-72 max-md:hidden"><b className="text-3xl">18 yil</b><p className="mb-8 mt-3">Biz ofislarni iqtisoddan tortib to premiumgacha jihozlaymiz</p><b className="text-3xl">1 soat</b><p className="mt-3">Tovarlarni tezkor yetkazib berish</p></div>
        </div></SwiperSlide>)}
    </Swiper>
    <Products title="Eng yaxshi mahsulotlar" add={add} open={open}/>
    <section className="wrap py-16"><Head title="5000 dan ortiq ofis mebellari bir joyda" to="/katalog" label="Katalog"/>
      <div className="grid auto-rows-[18rem] gap-6 md:grid-cols-5">{categories.map(([n,img,c,span=''],i)=><Link key={n} to={'/katalog?cat='+c} className={'group relative overflow-hidden rounded-3xl bg-[#f5f5f5] '+span}>
        <img src={'/img/'+img} alt="" className={'absolute bottom-0 right-0 size-full transition duration-500 group-hover:scale-105 '+(i?'object-contain object-bottom-right pt-14':'object-cover')}/>
        <h3 className="relative max-w-72 p-10 text-3xl">{n}</h3></Link>)}</div>
    </section>
    <Products title="Yangi mahsulotlar" tag="YANGI" add={add} open={open}/>
    <Products title="Aksiyadagi mahsulotlar" tag="AKSIYA" add={add} open={open}/>
    <section className="wrap py-16"><Head title="Aksiya" to="/aksiya" label="Barcha aksiyalar"/>
      <Slider>{news.map(([d,t,img])=><article key={t}><img src={'/img/'+img} alt="" className="h-64 w-full rounded-3xl object-cover"/><p className="my-4 text-gray-600">{d}</p><h3 className="text-2xl font-medium">{t}</h3></article>)}</Slider>
    </section>
    <section className="wrap grid items-center gap-12 py-16 lg:grid-cols-[2fr_1fr]">
      <div className="relative"><img src="/img/office-furnitures.png" alt="Ofis" className="w-full rounded-3xl"/>{[[18,55],[42,50],[60,75],[90,55]].map(([x,y])=><Link key={x} to="/katalog" style={{left:x+'%',top:y+'%'}} className="btn absolute !rounded-full bg-brand !px-5 text-2xl text-white">+</Link>)}</div>
      <div className="grid gap-8 text-xl"><p>⚙ O'rnatish va tozalash. Biz mebellarni ehtiyotkorlik bilan tezda yig'amiz va tozalikni ortda qoldiramiz.</p><p>🛡 Kafolat xizmati. 24 oy davomida bepul xizmat.</p><Link to="/kompaniya-haqida" className="btn bg-brand text-white">Kompaniya haqida batafsil</Link></div>
    </section>
    <section className="wrap"><div className="grid items-center gap-10 rounded-3xl bg-[#ae0612] p-8 text-white md:p-24 lg:grid-cols-2">
      <div><h2 className="text-4xl md:text-6xl">Ofisingizning bepul eskiz dizayniga buyurtma bering</h2><p className="mt-8 text-xl">So'rov qoldiring, biz sizga qo'ng'iroq qilamiz va bepul loyiha ishlab chiqamiz.</p></div>
      <form onSubmit={e=>{e.preventDefault();open()}} className="grid gap-6 rounded-3xl bg-[#f5f5f5] p-10 text-black"><label>Telefon raqamingiz*<input required type="tel" placeholder="+998 (99) 999-99-99" className="mt-2 w-full rounded-lg border bg-white p-4"/></label><button className="btn bg-brand text-white">Bepul buyurtma berish</button></form>
    </div></section>
    <section className="wrap py-24"><Head title="Sharxlar" to="/sharxlar" label="Barcha sharxlar"/>
      <Slider per={1.7}>{reviews.map(([n,s,img,t])=><article key={n} className="grid h-full overflow-hidden rounded-3xl bg-[#f5f5f5] md:grid-cols-2"><img src={'/img/'+img} alt="" className="h-full max-h-[450px] w-full rounded-3xl object-cover"/><div className="flex flex-col justify-between gap-8 p-10"><p className="text-xl">"{t}"</p><div><p className="text-3xl text-amber-400">{'★'.repeat(s)}<span className="text-gray-400">{'★'.repeat(5-s)}</span></p><p>{n}</p></div></div></article>)}</Slider>
    </section>
    <About/>
  </main>
}
