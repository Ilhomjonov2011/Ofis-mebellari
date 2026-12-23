import {useLocation} from 'react-router-dom'
import {news,reviews} from '../data'

// [rasm, sarlavha, matn]
const contact=[['operator.png','Operator bilan bog\'lanish','+998 (99) 999-99-99, du - shan: 9:00 - 18:00'],['map.png','Manzilimiz','Toshkent, Olmaliq K: No312']]
const pages={
 'kompaniya-haqida':['Kompaniya haqida',[['office-furnitures.png','18 yillik tajriba','Ofislarni iqtisoddan premiumgacha jihozlaymiz.'],['drawing-furnitures.png','Bepul dizayn loyiha','Ofisingiz uchun eskiz tayyorlaymiz.'],['dolina-company-contract.png','Tashakkurnomalar','Hamkorlarimizdan minnatdorchilik xatlari.']]],
 'loyihalar':['Tugallangan loyihalar',[['homepage-hero-bg3.jpg','Konferens zal','Namuna loyiha: yig\'ilish xonasini jihozlash.'],['homepage-hero-bg4.jpg','Xodimlar oshxonasi','Namuna loyiha: stol va stullar.'],['homepage-hero-bg1.jpg','Rahbar kabineti','Namuna loyiha: kabinet mebeli.']]],
 'sharxlar':['Sharxlar',reviews.map(([n,s,img,t])=>[img,n+' '+'★'.repeat(s),t])],
 'yetkazib-berish-va-tolash':['Yetkazib berish va to\'lash',[['akciyaProductIMage.png','Tezkor yetkazib berish','Tovarlarni 1 soatda yetkazamiz.'],['payment-plan.jpg','Bo\'lib to\'lash','Shartlarini operatordan bilib oling.'],['furniture-design.png','O\'rnatish va kafolat','Mebelni yig\'ib beramiz, 24 oy bepul xizmat.']]],
 'aksiya':['Aksiyalar',news.map(([d,t,img])=>[img,t,d])],
 'maqolalar':['Maqolalar',[['messy-office.jpg','Ish stolini tartibda saqlash','Hujjatlar uchun tortma va javonlardan foydalaning.'],['image-for-article-(small)-2.jpeg','Kreslo tanlash','Balandligi va suyanchig\'i sozlanadigan modelni tanlang.'],['image-for-article-(large)-4.jpg','Yig\'ilish xonasi','Stol o\'lchamini xodimlar soniga qarab tanlang.']]],
 'qollab-quvvatlash':['Qo\'llab-quvvatlash',contact],
 'boglanish':['Bog\'lanish',contact],
 'maxfiylik-siyosati':['Maxfiylik siyosati',[['laptop-background-image.png','Demo sayt','Formalarga yozilgan ma\'lumotlar saqlanmaydi va yuborilmaydi.']]],
}
export default function Info(){
  const [title,items]=pages[useLocation().pathname.slice(1)]||['Sahifa topilmadi',[]]
  return <main className="wrap min-h-screen pb-20 pt-32 max-md:pt-10"><h1 className="mb-10 text-4xl md:text-5xl">{title}</h1>
    <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">{items.map(([img,h,t])=><article key={h} className="group overflow-hidden rounded-3xl bg-[#f5f5f5]">
      <div className="overflow-hidden"><img src={'/img/'+img} alt={h} className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-110"/></div>
      <div className="p-6"><h2 className="mb-2 text-2xl">{h}</h2><p className="text-gray-600">{t}</p></div></article>)}</div>
  </main>
}
