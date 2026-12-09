import React,{useEffect,useMemo,useState} from 'react';
import {NavLink,Routes,Route,useLocation} from 'react-router-dom';
import Home from './pages/Home.jsx';
import Products from './pages/Products.jsx';
import Benefits from './pages/Benefits.jsx';
import About from './pages/About.jsx';

export const PRODUCTS=[
{id:1,name:'Nova X Pro 256 ГБ',cat:'Смартфоны',icon:'📱',price:89990,old:99990,rating:4.9,tag:'Хит',desc:'Яркий OLED-дисплей, быстрая камера и автономность на весь день.',details:['OLED-дисплей 6,7″','Память 256 ГБ','Камера 50 Мп','Гарантия 24 месяца']},
{id:2,name:'AeroBook 14 OLED',cat:'Ноутбуки',icon:'💻',price:119990,old:134990,rating:4.8,tag:'−11%',desc:'Лёгкий ноутбук для работы, учёбы и творчества.',details:['Экран OLED 14″','16 ГБ оперативной памяти','SSD 512 ГБ','Вес 1,25 кг']},
{id:3,name:'SoundCore Studio ANC',cat:'Аудио',icon:'🎧',price:24990,old:29990,rating:4.7,tag:'Новинка',desc:'Чистый звук и адаптивное шумоподавление.',details:['Активное шумоподавление','До 40 часов работы','Bluetooth 5.3','Быстрая зарядка']},
{id:4,name:'Pulse Watch 5',cat:'Гаджеты',icon:'⌚',price:18990,old:21990,rating:4.6,tag:'',desc:'Умные функции, спортивные режимы и контроль активности.',details:['AMOLED-дисплей','Мониторинг активности','Защита от воды','До 7 дней работы']},
{id:5,name:'Vision 55″ 4K QLED',cat:'ТВ',icon:'📺',price:64990,old:74990,rating:4.8,tag:'−13%',desc:'Большой экран с детализированным изображением 4K.',details:['Диагональ 55″','Разрешение 4K UHD','QLED-матрица','Smart TV']},
{id:6,name:'TabPro 11 Wi-Fi',cat:'Планшеты',icon:'📲',price:42990,old:47990,rating:4.7,tag:'',desc:'Универсальный планшет для чтения, заметок и развлечений.',details:['Экран 11″','Память 128 ГБ','Поддержка стилуса','Ёмкий аккумулятор']},
{id:7,name:'BoomBox Mini 360',cat:'Аудио',icon:'🔊',price:9990,old:12990,rating:4.5,tag:'Хит',desc:'Компактная колонка с объёмным звучанием.',details:['Мощность 20 Вт','Защита IPX6','До 15 часов работы','Bluetooth']},
{id:8,name:'Lumix Z50 Mirrorless',cat:'Фото',icon:'📷',price:76990,old:84990,rating:4.9,tag:'Новинка',desc:'Беззеркальная камера для фото и видео.',details:['Матрица APS-C','Видео 4K','Сменная оптика','Wi-Fi и Bluetooth']}
];
export const CATS=['Все',...new Set(PRODUCTS.map(p=>p.cat))];
export const money=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽';
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
export default function App(){
 const [theme,setTheme]=useState(()=>localStorage.getItem('ts-theme')||'light');
 const [cart,setCart]=useState(()=>read('ts-cart',[])),[favorites,setFavorites]=useState(()=>read('ts-favs',[]));
 const [orders,setOrders]=useState(()=>read('ts-orders',[])),[user,setUser]=useState(()=>read('ts-user',null));
 const [modal,setModal]=useState(''),[toast,setToast]=useState(''),[mobileMenu,setMobileMenu]=useState(false);
 const [chatOpen,setChatOpen]=useState(false),[chatText,setChatText]=useState('');
 const [messages,setMessages]=useState([{from:'bot',text:'Здравствуйте! Помогу выбрать технику. Что вас интересует?'}]);
 const location=useLocation();
 useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem('ts-theme',theme)},[theme]);
 useEffect(()=>localStorage.setItem('ts-cart',JSON.stringify(cart)),[cart]);
 useEffect(()=>localStorage.setItem('ts-favs',JSON.stringify(favorites)),[favorites]);
 useEffect(()=>localStorage.setItem('ts-orders',JSON.stringify(orders)),[orders]);
 useEffect(()=>localStorage.setItem('ts-user',JSON.stringify(user)),[user]);
 useEffect(()=>{setMobileMenu(false);window.scrollTo(0,0)},[location.pathname]);
 const notify=t=>{setToast(t);window.clearTimeout(notify.timer);notify.timer=window.setTimeout(()=>setToast(''),2300)};
 const count=cart.reduce((s,x)=>s+x.qty,0),total=cart.reduce((s,x)=>s+PRODUCTS.find(p=>p.id===x.id).price*x.qty,0);
 const add=id=>{setCart(old=>old.some(x=>x.id===id)?old.map(x=>x.id===id?{...x,qty:x.qty+1}:x):[...old,{id,qty:1}]);notify('Товар добавлен в корзину')};
 const change=(id,d)=>setCart(old=>old.map(x=>x.id===id?{...x,qty:x.qty+d}:x).filter(x=>x.qty>0));
 const toggleFav=id=>setFavorites(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);
 const checkout=()=>{if(!user){setModal('login');notify('Войдите, чтобы оформить заказ');return}if(!cart.length)return;setOrders(old=>[{id:Date.now().toString().slice(-6),date:new Date().toLocaleDateString('ru-RU'),items:count,total},...old]);setCart([]);setModal('orders');notify('Заказ успешно оформлен')};
 const sendChat=e=>{e.preventDefault();if(!chatText.trim())return;const text=chatText.trim();setMessages(m=>[...m,{from:'user',text},{from:'bot',text:'Спасибо за сообщение! Консультант скоро ответит. Также можете посмотреть каталог и сравнить модели.'}]);setChatText('')};
 const signIn=e=>{e.preventDefault();const fd=new FormData(e.currentTarget);setUser({name:fd.get('name')||String(fd.get('email')).split('@')[0],email:fd.get('email')});setModal('');notify('Вы вошли в аккаунт')};
 return <div className="app">
  <header className="header"><div className="container nav">
   <NavLink className="logo" to="/"><span>⚡</span>Тяпкин<b>Shop</b></NavLink>
   <button className="menu-toggle" onClick={()=>setMobileMenu(!mobileMenu)} aria-label="Открыть меню">☰</button>
   <nav className={mobileMenu?'nav-links open':'nav-links'}>
    <NavLink to="/" end>Главная</NavLink><NavLink to="/products">Товары</NavLink><NavLink to="/benefits">Преимущества</NavLink><NavLink to="/about">О нас</NavLink>
   </nav>
   <div className="actions"><button className="icon-btn" onClick={()=>setTheme(theme==='dark'?'light':'dark')} aria-label="Сменить тему">{theme==='dark'?'☀️':'🌙'}</button><button className="icon-btn" onClick={()=>setModal('cart')} aria-label="Корзина">🛒<i>{count}</i></button><button className="account-btn" onClick={()=>setModal(user?'account':'login')}>👤 <span>{user?user.name:'Войти'}</span></button></div>
  </div></header>
  <main><Routes>
   <Route path="/" element={<Home add={add} favorites={favorites} toggleFav={toggleFav}/>}/>
   <Route path="/products" element={<Products add={add} favorites={favorites} toggleFav={toggleFav}/>}/>
   <Route path="/benefits" element={<Benefits/>}/>
   <Route path="/about" element={<About/>}/>
   <Route path="*" element={<Home add={add} favorites={favorites} toggleFav={toggleFav}/>}/>
  </Routes></main>
  <footer><div className="container footer-inner"><NavLink className="logo" to="/"><span>⚡</span>Тяпкин<b>Shop</b></NavLink><p>Современная электроника по честным ценам.</p><div className="footer-links"><NavLink to="/products">Каталог</NavLink><NavLink to="/benefits">Преимущества</NavLink><NavLink to="/about">Контакты</NavLink></div><span>© 2026 ТяпкинShop. Все права защищены.</span></div></footer>
  <button className="chat-fab" onClick={()=>setChatOpen(!chatOpen)} aria-label="Открыть чат">💬</button>
  {chatOpen&&<aside className="chat-window"><div className="chat-head"><div><b>Консультант ТяпкинShop</b><small>● онлайн</small></div><button onClick={()=>setChatOpen(false)}>×</button></div><div className="chat-messages">{messages.map((m,i)=><div key={i} className={'message '+m.from}>{m.text}</div>)}</div><form className="chat-form" onSubmit={sendChat}><input value={chatText} onChange={e=>setChatText(e.target.value)} placeholder="Ваш вопрос…"/><button className="button primary">➤</button></form></aside>}
  {modal&&<div className="overlay" onMouseDown={e=>e.target===e.currentTarget&&setModal('')}><section className="modal"><button className="modal-close" onClick={()=>setModal('')}>×</button>
   {modal==='cart'&&<><h2>Корзина</h2>{cart.length? <>{cart.map(x=>{const p=PRODUCTS.find(z=>z.id===x.id);return <div className="cart-row" key={x.id}><div><b>{p.name}</b><small>{money(p.price)} × {x.qty}</small></div><div className="qty"><button onClick={()=>change(x.id,-1)}>−</button><b>{x.qty}</b><button onClick={()=>change(x.id,1)}>+</button></div></div>})}<div className="cart-total"><b>Итого</b><strong>{money(total)}</strong></div><button className="button primary full" onClick={checkout}>Оформить заказ</button></>:<p className="muted-text">Корзина пока пуста.</p>}</>}
   {modal==='login'&&<><h2>Вход / регистрация</h2><p className="muted-text">Демо-авторизация хранится только в этом браузере.</p><form onSubmit={signIn} className="auth-form"><label>Имя<input name="name" placeholder="Ваше имя"/></label><label>Email<input name="email" type="email" required placeholder="you@mail.ru"/></label><button className="button primary full">Продолжить</button></form></>}
   {modal==='account'&&<><h2>Здравствуйте, {user?.name}!</h2><p>{user?.email}</p><button className="button secondary full" onClick={()=>setModal('orders')}>История заказов ({orders.length})</button><button className="button secondary full spaced" onClick={()=>{setUser(null);setModal('');notify('Вы вышли из аккаунта')}}>Выйти</button></>}
   {modal==='orders'&&<><h2>История заказов</h2>{orders.length?orders.map(o=><div className="cart-row" key={o.id}><div><b>Заказ №{o.id}</b><small>{o.date} · {o.items} шт.</small></div><strong>{money(o.total)}</strong></div>):<p className="muted-text">Заказов пока нет.</p>}</>}
  </section></div>}
  {toast&&<div className="toast">{toast}</div>}
 </div>
}
