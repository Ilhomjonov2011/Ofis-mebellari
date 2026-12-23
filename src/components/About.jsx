import {useState} from 'react'
import {Slider} from './Sections'
const logos=['/svg/sberbank-company-logo.svg','/img/ksg-company-logo.png','/img/dedal-company-logo.png','/img/phsv-company-logo.png','/img/rivera-company-logo.png','/img/anonym-company-logo.png']

export default function About(){
  const [open,setOpen]=useState(false)
  return <>
    <section className="wrap pb-10"><h2 className="mb-10 max-w-3xl text-4xl md:text-5xl">Biz eng yirik kompaniyalar bilan hamkorlik qilamiz</h2>
      <Slider per={4.5}>{logos.map(src=><div key={src} className="grid h-32 place-items-center rounded-2xl bg-[#f5f5f5] p-6"><img src={src} alt="Hamkor" className="max-h-full max-w-full object-contain grayscale"/></div>)}</Slider>
    </section>
    <section className="wrap pb-20"><div className="rounded-3xl border border-gray-300 p-6 md:p-12">
      <h2 className="mb-6 text-4xl">Ofis mebellari</h2>
      <div className={'relative overflow-hidden text-gray-600 transition-[max-height] duration-700 md:columns-2 md:gap-20 '+(open?'max-h-[60rem]':'max-h-56')}>
        <p className="mb-4">Sizning e'tiboringizga zamonaviy, ergonomik va ayni paytda maksimal darajada funktsional ofis interyerlarini yaratish uchun kerak bo'lgan barcha narsalarni o'z ichiga olgan narxlari bilan ofis mebellari katalogini taqdim etamiz.</p>
        <p className="mb-4">Bizning yordamimiz bilan siz har qanday ofisni, qanchalik katta bo'lmasin, bemalol jihozlashingiz, menejerlar va xodimlar uchun qulay ish sharoitlarini yaratishingiz mumkin.</p>
        <p>Biz taklif qilayotgan mebel mahsulotlarining narxlari diapazoni keng – bizda Rossiyada ishlab chiqarilgan arzon ofis mebellari ham, Italiya, Ispaniya, Germaniya, AQSh va Xitoyning hashamatli modellari ham bor.</p>
        {!open&&<div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white"/>}
      </div>
      <button onClick={()=>setOpen(!open)} className="mt-4 cursor-pointer text-[#ae0612]">{open?'Matnni yopish':'Matnni kengaytirish'}</button>
    </div></section>
  </>
}
