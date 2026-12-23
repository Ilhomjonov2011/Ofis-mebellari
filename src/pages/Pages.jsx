import {Link,useSearchParams,useLocation} from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import {products} from '../data'
export function Catalog(props){
  const [s]=useSearchParams()
  const q=(s.get('q')||'').toLowerCase(), cat=s.get('cat')
  const list=products.filter(p=>p.title.toLowerCase().includes(q)&&(!cat||p.cat===cat))
  return <main className="wrap min-h-screen pb-20 pt-32 max-md:pt-10"><h1 className="mb-10 text-5xl">{cat||'Katalog'}</h1>
    {!list.length&&<p>Hech narsa topilmadi. Boshqa so‘z bilan qidiring.</p>}
    <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">{list.map(p=><ProductCard key={p.id} p={p} {...props}/>)}</div></main>
}
export function Cart({cart,remove,open}){
  const total=cart.reduce((a,p)=>a+Number(p.price.replaceAll('.','')),0)
  return <main className="wrap min-h-screen pb-20 pt-32 max-md:pt-10"><h1 className="mb-10 text-5xl">Savatcha</h1>
    {cart.map((p,i)=><div key={i} className="mb-4 flex items-center gap-6 rounded-2xl bg-[#f5f5f5] p-4"><img src={p.images[0]} alt="" className="size-24 rounded-lg object-cover"/><p className="flex-1">{p.title}<br/><b>{p.price} so'm</b></p><button onClick={()=>remove(i)} className="btn">O‘chirish</button></div>)}
    {cart.length?<><p className="my-6 text-2xl">Jami: {total.toLocaleString('de-DE')} so'm</p><button onClick={open} className="btn bg-brand text-white">Buyurtma berish</button></>:<Link to="/katalog" className="btn inline-block bg-brand text-white">Savat bo‘sh. Katalogga o‘tish</Link>}</main>
}
export {default as Info} from './Info'
