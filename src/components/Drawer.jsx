import {Link,useLocation,useNavigate} from 'react-router-dom'
import {slug} from '../data'

const links=[
 ['Mebellar katalogi','/katalog','M3 6h18v12H3z'],
 ['Bosh sahifa','/','M3 10l9-7 9 7v11H3zM8 17h8'],
 ['Kompaniya haqida',slug('Kompaniya haqida'),'M3 3h18v18H3zM12 11v6M12 7v1'],
 ['Tugallangan loyihalar',slug('Loyihalar'),'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'],
 ['Sharxlar',slug('Sharxlar'),'M3 4h18v13H9l-5 4v-4H3zM7 9h10M7 13h7'],
 ['Yetkazib berish va to\'lash',slug('Yetkazib berish va to\'lash'),'M3 3h18v18H3zM15 8H10v4h4v4H9M12 6v12'],
 ['Aksiyalar',slug('Aksiya'),'M3 3h18v18H3zM8 16l8-8M8 8h1M15 16h1'],
 ['Qo\'llab-quvvatlash','/qollab-quvvatlash','M5 17v-6a7 7 0 0 1 14 0v6M5 12h3v6H5zM16 12h3v6h-3zM17 18l-4 3'],
]
export default function Drawer({open,close}){
  const {pathname}=useLocation()
  const go=useNavigate()
  return <div className={'fixed inset-0 z-50 transition-all duration-500 '+(open?'visible':'invisible')}>
    <div onClick={close} className={'absolute inset-0 bg-black/75 transition-opacity duration-500 '+(open?'opacity-100':'opacity-0')}/>
    <aside className={'relative h-full w-[min(30rem,88vw)] overflow-y-auto bg-white px-6 py-10 transition-transform duration-500 md:px-11 '+(open?'translate-x-0':'-translate-x-full')}>
      <div className="flex items-center justify-between"><b className="text-2xl md:text-3xl">OFIS <span className="text-brand">MEBELLARI</span></b>
        <button onClick={close} aria-label="Yopish" className="size-11 cursor-pointer rounded-lg bg-brand text-3xl text-white">×</button></div>
      <div className="my-10 flex items-center gap-6 text-3xl text-gray-500"><i className="h-0.5 flex-1 bg-gray-300"/><button onClick={()=>go(-1)} className="cursor-pointer">‹</button><button onClick={()=>go(1)} className="cursor-pointer">›</button></div>
      <nav className="grid gap-7">{links.map(([name,to,d])=><Link key={name} to={to} onClick={close} className={'flex items-center gap-4 text-xl transition hover:text-brand '+(pathname===to?'text-[#ae0612]':'text-gray-500')}>
        <svg viewBox="0 0 24 24" className="size-8 shrink-0 fill-none stroke-current stroke-[1.7]"><path d={d}/></svg>{name}</Link>)}</nav>
    </aside>
  </div>
}
