import {Link} from 'react-router-dom'
import {menu,slug} from '../data'
const Col=({title,items})=><div><h4 className="mb-6 text-3xl">{title}</h4>{items.map(([n,to])=><Link key={n} to={to} className="block py-1 text-gray-300 hover:text-white">{n}</Link>)}</div>
// Ikonka shakli clip-path bilan kesib olinadi
const Icon=({d})=><span className="block size-[24px] bg-white" style={{clipPath:`path(evenodd,"${d}")`}}/>
const WA="M12 1A11 11 0 0 0 2.5 17.5L1 23L6.7 21.5A11 11 0 1 0 12 1ZM12 3A9 9 0 1 1 7.3 19.7L4 20.6L4.9 17.4A9 9 0 0 1 12 3ZM8.5 7C7 8 7 10 9 13S13 17 15.5 17C17 17 17.5 15.5 17.2 15L14.5 13.7L13.3 15C11.5 14.3 10 12.8 9.2 11.2L10.4 10L9.2 7Z"
const VK="M2 6H5.5C5.7 11 8 13 9.5 13.4V6H12.8V10.3C14.5 10.1 16.4 8.2 17 6H20.3C19.8 8.8 17.8 10.7 16.5 11.5C17.8 12.1 20 13.8 21 17H17.4C16.6 14.7 14.8 13.3 12.8 13.1V17H12.4C6 17 2.2 12.7 2 6Z"
export default function Footer({open}){
  return <footer className="bg-[#222] pt-24 text-white"><div className="wrap">
    <div className="grid gap-10 pb-24 md:grid-cols-4">
      <div className="max-md:hidden"><p className="text-4xl font-bold">OFIS <span className="text-brand">MEBELLARI</span></p><p className="mt-10 max-w-md text-gray-400">Saytdagi barcha ma'lumotlar faqat ma'lumot olish uchun mo'ljallangan.</p></div>
      <Col title="Katalog" items={['Boshqaruvchi kabineti','Xodimlar uchun mebel','Boshqaruvchilar uchun stul','Ofis stullari','Ofis divanlari','Qabul qilish stollari','Call markazlari uchun mebel','Sud uchun mebellar'].map(n=>[n,'/katalog'])}/>
      <Col title="Kompaniya" items={[...menu.slice(0,5),'Maqolalar','Bog\'lanish'].map(n=>[n,slug(n)])}/>
      <div><h4 className="mb-6 text-3xl">Bog'lanish</h4><p className="text-3xl">+998 (99) 999-99-99</p><p className="mt-6 text-gray-300">Toshkent, Olmaliq K: No312<br/>du - shan: 9:00dan 18:00gacha<br/>xyaxyobek4@gmail.com</p>
        <div className="mt-6 flex gap-4"><a href="https://wa.me/998999999999" aria-label="WhatsApp" className="btn grid place-items-center bg-green-500 !px-4"><Icon d={WA}/></a><a href="https://vk.com" aria-label="VK" className="btn grid place-items-center bg-blue-600 !px-4"><Icon d={VK}/></a><button onClick={open} className="btn bg-brand">Savol yuborish</button></div></div>
    </div>
    <div className="flex flex-wrap justify-between gap-4 border-t border-gray-600 py-12 text-gray-400"><span>© «Ofis Mebellari», 2026</span><Link to="/maxfiylik-siyosati">Maxfiylik siyosati</Link><span>Ma'sul shaxs Jasurbek</span></div>
  </div></footer>
}
