export const menu=['Kompaniya haqida','Loyihalar','Sharxlar','Yetkazib berish va to\'lash','Aksiya','Katalog']
export const slug=t=>t==='Katalog'?'/katalog':'/'+t.toLowerCase().replaceAll(' ','-').replaceAll("'",'')
export const tabs=['Barchasi','Boshqaruvchilar uchun','Xodimlar uchun','Ofis divanlari','Qabul qilish stollari','Boshqa']
const p=(id,cat,title,price,country,images,tags=[])=>({id,cat,title,price,country,images:images.map(i=>'/img/'+i),tags})
export const products=[
 p(209794,'Boshqa','Samuray KL-2.041 ofis stuli','3.626.000','Turkiya',['office-black-chair.png','img-for-catalog3.jpg'],['YANGI']),
 p(209770,'Boshqaruvchilar uchun','Samuray S-3.041 boshqaruvchi stuli','3.400.000','Xitoy',['img-for-catalog3.jpg','office-black-chair.png','img-for-catalog2.jpg']),
 p(209747,'Xodimlar uchun','Xodimlar uchun mebel Cliford','2.300.000','Rossiya',['office-furniture.png','image-for-article-(large)-1.jpg']),
 p(209722,'Boshqaruvchilar uchun','Gamma Direct rahbari uchun ofis','5.643.000','Turkiya',['dark-jig-colored-desk-chair-for-office.jpg','image-for-article-(large)-3.webp'],['YANGI']),
 p(209728,'Boshqaruvchilar uchun','Onix Direct menejeri uchun kabinet','4.100.000','Belarussiya',['cabinet-products-for-managers.jpg','cabinet-products-for-managers1.jpg'],['AKSIYA']),
 p(209730,'Ofis divanlari','Napaleon ofis divani','2.900.000','Rossiya',['image-for-article-(large).webp','yellow-furnitures.png'],['AKSIYA']),
 p(209740,'Qabul qilish stollari','Riva qabul stoli','3.100.000','Italiya',['img-for-catalog5.jpg','reception-desk.png'],['AKSIYA','YANGI']),
]
 
products.push(
 p(209763,'Ofis divanlari','Frank divani','8.765.000','Rossiya',[],['YANGI']),
 p(209750,'Xodimlar uchun','Metall System ish joyi','4.250.000','Turkiya',[],['AKSIYA','YANGI']),
 p(209755,'Boshqa','Ergo to\'r suyanchiqli kreslo','1.450.000','Xitoy',[],['AKSIYA']),
 p(209757,'Qabul qilish stollari','Lux qabul stoli','5.200.000','Italiya',[],['YANGI']),
)
// har bir mahsulotga bo'limiga mos 4 ta rasm
const pool={'Boshqaruvchilar uchun': ['cabinet-products-for-managers.jpg', 'cabinet-products-for-managers1.jpg', 'cabinet-products-for-managers2.jpg', 'dark-jig-colored-desk-chair-for-office.jpg', 'image-for-article-(large)-3.webp', 'brown-furniture.jpg', 'homepage-hero-bg1.jpg'], 'Xodimlar uchun': ['office-furniture.png', 'image-for-article-(large)-1.jpg', 'image-for-article-(small)-1.jpg', 'office-furnitures.png', 'homepage-hero-bg3.jpg', 'black-furnitures.png'], 'Ofis divanlari': ['image-for-article-(large).webp', 'yellow-furnitures.png', 'image-for-article-(small).jpg', 'image-for-article-(small)-5.jpg', 'img-for-catalog4.jpg', 'image-for-article-(large)-5.jpg'], 'Qabul qilish stollari': ['img-for-catalog5.jpg', 'reception-desk.png', 'furniture-img-for-reviews-page.jpg', 'akciyaProductIMage.png', 'homepage-hero-bg5.jpg'], 'Boshqa': ['img-for-catalog3.jpg', 'office-black-chair.png', 'img-for-catalog2.jpg', 'image-for-article-(small)-2.jpeg', 'red-chair-furniture.png']}
const used={}
products.forEach(x=>{const list=pool[x.cat], n=used[x.cat]=(used[x.cat]??-1)+1
  x.images=[0,1,2,3].map(i=>'/img/'+list[(n*2+i)%list.length])})
export const categories=[['Menejerning ofisi','red-chair-furniture.png','Boshqaruvchilar uchun','md:col-span-2 md:row-span-2'],['Xodimlar uchun mebel','furniture-for-staff.png','Xodimlar uchun','md:col-span-2'],['Qabul qilish stollari','reception-desk.png','Qabul qilish stollari'],['Ofis kreslolari','office-black-chair.png','Boshqa'],['Ofis divanlari','office-red-sofas.png','Ofis divanlari'],['Uchrashuv stollari','meeting-tables.png','Boshqa']]
export const news=[['22 iyun 2023','Onix Direct kabinetini chegirma bilan sotib olishga shoshiling','cabinet-products-for-managers.jpg'],['20 avgust 2023','Bosh menejer uchun Tour Wood dan kabinetini chegirma bilan sotib olishga shoshiling','yellow-furnitures.png'],['16 noyabr 2023','Ofisdan bepul yetkazib berish','akciyaProductIMage.png'],['22 iyun 2023','0-0-24 hammasi uchun','payment-plan.jpg']]
export const reviews=[['Adhambek Soliyev',5,'furniture-img-for-reviews-page.jpg','Men ushbu kompaniya xodimlariga yuqori sifatli mebel tanlashda yordam bergani uchun minnatdorchilik bildiraman. Mebel va xizmat sifatidan juda mamnunman!'],['Azizaxon',4,'gray-furnitures.jpg','Menga keltirilgan mebelda ayrim muammolar bor edi, lekin hal qilib berishdi.']]
