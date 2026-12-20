import React from 'react';
import './styles.css';

const icons = {
  basket: <><path d="M3 9h18l-2 11H5L3 9Z"/><path d="m8 9 4-6 4 6M9 13v3m6-3v3"/></>,
  menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
  search: <><circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/></>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  chevron: <path d="m8 10 4 4 4-4"/>,
  user: <><circle cx="12" cy="8" r="3.5"/><path d="M5 20v-2a7 7 0 0 1 14 0v2"/></>,
  bag: <><rect x="4" y="7" width="16" height="14" rx="2"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></>,
  arrow: <><path d="M4 12h15m-6-6 6 6-6 6"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
  phone: <path d="M21 17.5v2a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 2.5 5.2 2 2 0 0 1 4.5 3h2a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.8l-1.2 1.2a14 14 0 0 0 6.1 6.1l1.2-1.2a2 2 0 0 1 1.8-.6l3 .5a2 2 0 0 1 1.7 2Z"/>,
  truck: <><path d="M3 5h12v12H3zM15 10h4l3 3v4h-7"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></>,
  check: <path d="m5 12 4 4 10-10"/>,
};
function Icon({ name, size = 22 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>;
}

const categories = [
  { title: 'Special Offers', offer: true },
  { title: 'Oil & Ghee', tile: 0 },
  { title: 'Dals & Pulses', tile: 1 },
  { title: 'Atta, Flour & Rava', tile: 2 },
  { title: 'Salt, Sugar & Jaggery', tile: 3 },
  { title: 'Coconut, Tamarind & Onion', tile: 4 },
  { title: 'Millets & Grains', tile: 5 },
  { title: 'Masala & Spices', tile: 6 },
  { title: 'Rice & Rice Products', tile: 16 },
  { title: 'Fresh Fruits & Vegetables', tile: 17 },
  { title: 'Dry Fruits & Nuts', tile: 7 },
  { title: 'Coffee', tile: 8 },
  { title: 'Tea', tile: 9 },
  { title: 'Milk & Health Drinks', tile: 10 },
  { title: 'Oral Care', tile: 11 },
  { title: 'Bath & Body', tile: 12 },
  { title: 'Hand Wash', tile: 13 },
  { title: 'Laundry & Home Care', tile: 14 },
  { title: 'Snacks & Biscuits', tile: 18 },
  { title: 'Dishwashing', tile: 19 },
];

function Brand({ footer = false }) {
  return <a className={`brand ${footer ? 'brand--footer' : ''}`} href="#home" aria-label="FreshLane Mart homepage">
    <span className="brand-mark"><Icon name="basket" size={28}/></span>
    <span><span className="brand-name">FreshLane<span> Mart</span></span>{!footer && <span className="brand-tagline">Your everyday grocery store</span>}</span>
  </a>;
}
function Header() {
  return <header>
    <div className="announcement"><Icon name="truck" size={18}/> <span>Fresh groceries. Same-day delivery in selected areas.</span></div>
    <div className="header-inner">
      <div className="header-main">
        <a className="icon-button mobile-menu" href="#categories" aria-label="Browse categories"><Icon name="menu"/></a>
        <Brand />
        <div className="location location--desktop"><Icon name="pin"/><div><small>Delivering to</small><strong>Select your location</strong></div><Icon name="chevron" size={16}/></div>
        <label className="search search--desktop"><Icon name="search"/><input placeholder="Search groceries, brands and more" aria-label="Search products" type="search"/></label>
        <div className="header-actions"><span className="account" title="Account"><Icon name="user"/><span>Account</span></span><span className="bag" title="Shopping bag"><Icon name="bag"/><span>Bag</span></span></div>
      </div>
      <div className="header-mobile-secondary">
        <label className="search"><Icon name="search" size={20}/><input placeholder="Search for groceries" aria-label="Search products" type="search"/></label>
        <div className="location"><Icon name="pin" size={19}/><strong>Select your location</strong><Icon name="chevron" size={16}/></div>
      </div>
    </div>
    <nav className="category-nav" aria-label="Homepage navigation"><div className="nav-inner"><a className="nav-active" href="#categories"><Icon name="menu" size={18}/> All categories</a><a href="#categories">Grocery & Staples</a><a href="#categories">Beverages</a><a href="#categories">Personal Care</a><a href="#categories">Home Care</a><a href="#categories" className="nav-offer">Today's Offers</a></div></nav>
  </header>;
}
function Hero() {
  return <section className="hero" aria-label="Grocery essentials">
    <div className="hero-inner">
      <div className="hero-copy">
        <span className="hero-kicker">GROCERY ESSENTIALS</span>
        <h1>Good food.<br/>Great savings.</h1>
        <p>Stock up on fresh, everyday favourites at great prices.</p>
        <a className="shop-button" href="#categories">Explore groceries <Icon name="arrow" size={19}/></a>
      </div>
      <div className="hero-image" role="img" aria-label="Fresh groceries and everyday pantry essentials" />
    </div>
  </section>;
}
function CategoryCard({ category }) {
  return <article className="category-card">
    {category.offer ? <div className="category-photo offer-photo"><span className="offer-top">FRESHLANE DEALS</span><span className="offer-main">BIG<br/>SAVINGS</span><span className="offer-bottom">Everyday low prices</span></div> : <img className="category-photo grocery-photo" src={`/images/category-${String(category.tile).padStart(2, '0')}.webp`} alt={category.title}/>}
    <h3>{category.title}</h3>
  </article>;
}
function Categories() {
  return <section className="category-section" id="categories">
    <div className="section-heading"><div><h2>Browse categories</h2><p>Find everything you need for your home.</p></div><span className="category-count">{categories.length} categories</span></div>
    <div className="category-grid">{categories.map(category => <CategoryCard key={category.title} category={category}/>)}</div>
  </section>;
}

const products = [
  { name: 'Sunflower Cooking Oil', size: '1 L', price: 180, mrp: 200 },
  { name: 'Premium Urad Dal', size: '1 kg', price: 169, mrp: 210 },
  { name: 'Fresh Red Onions', size: '1 kg', price: 34, mrp: 55 },
  { name: 'Idli Rava', size: '1 kg', price: 48, mrp: 65 },
  { name: 'Lemon Dishwash Bar', size: '155 g', price: 15 },
  { name: 'Fresh Citrus Dishwash Bar', size: '110 g', price: 10 },
  { name: 'Pure Groundnut Oil', size: '1 L', price: 185, mrp: 215 },
  { name: 'Whole White Urad Dal', size: '1 kg', price: 149, mrp: 180 },
  { name: 'Raw Groundnuts', size: '500 g', price: 89, mrp: 110 },
  { name: 'Herbal Sandalwood Soap', size: '3 × 100 g', price: 125, mrp: 155 },
  { name: 'Refined Rice Bran Oil', size: '1 L', price: 157, mrp: 190 },
  { name: 'Whole Cumin Seeds', size: '100 g', price: 45, mrp: 55 },
  { name: 'Split Black Urad Dal', size: '500 g', price: 72, mrp: 95 },
  { name: 'Whole Green Moong', size: '500 g', price: 65, mrp: 85 },
  { name: 'Fine Bombay Rava', size: '1 kg', price: 42, mrp: 57 },
  { name: 'Premium Everyday Tea', size: '250 g', price: 110, mrp: 140 },
];

function ProductCard({ product, index }) {
  const [quantity, setQuantity] = React.useState(0);
  const discount = product.mrp ? product.mrp - product.price : 0;
  return (
    <article className="product-card">
      <div className="product-media">
        <img src={`/images/product-${String(index).padStart(2, '0')}.webp`} alt={product.name} />
        {discount > 0 && <span className="product-discount">₹{discount} off</span>}
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-size">{product.size}</p>
        <div className="product-prices"><strong>₹{product.price}</strong>{product.mrp && <del>₹{product.mrp}</del>}</div>
      </div>
      {quantity === 0
        ? <button type="button" className="product-add" onClick={() => setQuantity(1)} aria-label={`Add ${product.name}`}>+ Add</button>
        : <div className="product-quantity" aria-label={`Quantity of ${product.name}`}>
            <button type="button" onClick={() => setQuantity(q => Math.max(0, q - 1))} aria-label={`Remove one ${product.name}`}>−</button>
            <span aria-live="polite">{quantity}</span>
            <button type="button" onClick={() => setQuantity(q => q + 1)} aria-label={`Add one ${product.name}`}>+</button>
          </div>}
    </article>
  );
}
function Products() {
  return (
    <section className="products-section" id="products">
      <div className="section-heading"><h2>Products</h2></div>
      <div className="product-grid">
        {products.map((product, index) => <ProductCard key={product.name} product={product} index={index} />)}
      </div>
    </section>
  );
}

function Footer() {
  const policies=['Payment Policy','Privacy Policy','Returns & Refunds','Shipping Policy','Terms & Conditions'];
  const quickLinks=['Home','My Account','My Orders','About Us','Contact Us'];
  return <footer className="footer">
    <div className="footer-inner">
      <div className="footer-contact"><Brand footer/><h2>Contact information</h2><div className="contact-row"><Icon name="pin" size={19}/><div><strong>Head office</strong><p>Mumbai, Maharashtra, India</p></div></div><div className="contact-row"><Icon name="mail" size={19}/><div><strong>Email</strong><p>hello@freshlane.example</p></div></div><div className="contact-row"><Icon name="phone" size={19}/><div><strong>Customer support</strong><p>Mon – Sat, 9 AM – 7 PM</p></div></div></div>
      <div><h2>Policy information</h2><ul>{policies.map(p=><li key={p}><Icon name="check" size={16}/>{p}</li>)}</ul></div>
      <div><h2>Quick links</h2><ul>{quickLinks.map(p=><li key={p}><Icon name="check" size={16}/>{p==='Home'?<a href="#home">{p}</a>:p}</li>)}</ul></div>
    </div>
    <div className="footer-bottom"><span>© 2026 FreshLane Mart.</span><span>Demo storefront · Homepage design</span></div>
  </footer>;
}
export default function App() {
  return <div id="home"><Header/><main><Hero/><Categories/><Products/></main><Footer/></div>;
}
