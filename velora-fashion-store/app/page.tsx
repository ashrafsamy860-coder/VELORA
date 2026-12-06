"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Truck, ShieldCheck, Headphones, RefreshCw } from "lucide-react";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
export default function Home(){
 const [subscribed,setSubscribed]=useState(false);
 return <>
  <section className="hero hero-fresh">
   <div className="hero-fresh-copy">
    <span className="fresh-index">AUTUMN / WINTER 2026</span>
    <p className="fresh-note">PRIVATE EDIT<br/>CAIRO / GIZA</p>
    <h1><span>Modern</span><em>form.</em><span>Quiet luxury.</span></h1>
    <div className="hero-fresh-bottom">
     <p>Precise silhouettes.<br/>Exceptional materials.<br/>Designed to endure.</p>
     <Link className="circle-link" href="/shop" aria-label="Explore the collection"><ArrowRight size={20}/></Link>
    </div>
   </div>
   <div className="hero-fresh-image">
    <img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1800&q=90" alt="VELORA spring campaign"/>
    <div className="fresh-sticker">NEW<br/>STORIES / 26</div>
   </div>
   <div className="fresh-marquee" aria-label="Collection announcement"><span>NEW SEASON&nbsp;&nbsp;•&nbsp;&nbsp; CAIRO &nbsp;&nbsp;•&nbsp;&nbsp; WOMEN &nbsp;&nbsp;•&nbsp;&nbsp; MEN &nbsp;&nbsp;•&nbsp;&nbsp; OBJECTS &nbsp;&nbsp;•&nbsp;&nbsp;</span></div>
  </section>
  <section className="service-strip">
   <div><Truck/><span><b>Complimentary delivery</b><small>On orders over EGP 3,000</small></span></div><div><ShieldCheck/><span><b>Secure checkout</b><small>Your details stay protected</small></span></div><div><Headphones/><span><b>Here to help</b><small>Personal customer care</small></span></div><div><RefreshCw/><span><b>Easy returns</b><small>14-day return window</small></span></div>
  </section>
  <section className="section container"><div className="section-heading"><div><span className="eyebrow">A CURATED SELECTION</span><h2>Trending <em>now.</em></h2></div><Link href="/shop" className="text-link">VIEW ALL {products.length} PIECES <ArrowRight size={16}/></Link></div><div className="product-grid">{[...products].sort((a,b)=>b.reviews-a.reviews).slice(0,8).map(p=><ProductCard key={p.id} product={p}/>)}</div></section>
  <section className="editorial container" id="story"><div className="editorial-image"><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85" alt="Fashion editorial"/></div><div className="editorial-copy"><span className="eyebrow">THE VELORA POINT OF VIEW</span><h2>Make room for<br/><em>what matters.</em></h2><p>We believe getting dressed should feel effortless. VELORA brings together versatile silhouettes, considered details and pieces that earn their place in your wardrobe.</p><Link href="/shop" className="text-link">EXPLORE OUR WORLD <ArrowRight size={16}/></Link></div></section>
  <section className="category-feature container"><Link href="/shop?category=Women" className="category-tile"><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85" alt="Women collection"/><span>01 / WOMEN</span><b>Everyday<br/>elevation <ArrowRight/></b></Link><Link href="/shop?category=Men" className="category-tile"><img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85" alt="Men collection"/><span>02 / MEN</span><b>Quiet<br/>confidence <ArrowRight/></b></Link></section>
  <section className="newsletter-band"><span className="eyebrow">A NOTE FROM VELORA</span><h2>Good things, <em>occasionally.</em></h2><p>Sign up for first access to new collections and considered edits.</p>{subscribed?<p role="status" className="inline-success">You are on the list. Welcome to VELORA.</p>:<form onSubmit={(e)=>{e.preventDefault();setSubscribed(true);}}><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" type="email" placeholder="Email address" required/><button type="submit">SUBSCRIBE <ArrowRight size={15}/></button></form>}</section>
 </>;
}
