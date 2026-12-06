"use client";
import Link from "next/link";
import { Search, Heart, ShoppingBag, Menu, X, ArrowRight } from "lucide-react";
import { useSelector } from "react-redux";
import { RootState } from "@/lib/store";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
export default function Header(){
 const cart=useSelector((s:RootState)=>s.shop.cart.reduce((a,b)=>a+b.quantity,0));
 const wish=useSelector((s:RootState)=>s.shop.wishlist.length);
 const [open,setOpen]=useState(false);
 const [searchOpen,setSearchOpen]=useState(false);
 const [query,setQuery]=useState("");
 const router=useRouter();

 useEffect(()=>{
  const closeOnEscape=(event:KeyboardEvent)=>{
   if(event.key==="Escape"){setOpen(false);setSearchOpen(false);}
  };
  window.addEventListener("keydown",closeOnEscape);
  return ()=>window.removeEventListener("keydown",closeOnEscape);
 },[]);

 const submitSearch=(event:React.FormEvent)=>{
  event.preventDefault();
  const value=query.trim();
  if(!value)return;
  setSearchOpen(false);
  setQuery("");
  router.push(`/shop?search=${encodeURIComponent(value)}`);
 };
 return <>
  <div className="announcement"><span>Complimentary delivery over EGP 3,000</span><span className="announce-right">Cairo &nbsp; / &nbsp; Alexandria &nbsp; / &nbsp; Nationwide</span></div>
  <header className="header">
   <button className="mobile-menu icon-btn" onClick={()=>setOpen(!open)} aria-label={open?"Close menu":"Open menu"} aria-expanded={open}>{open?<X/>:<Menu/>}</button>
   <Link href="/" className="logo">VELORA<span>.</span></Link>
   <nav className={open?"nav nav-open":"nav"}>
    <Link href="/" onClick={()=>setOpen(false)}>Home</Link><Link href="/shop" onClick={()=>setOpen(false)}>Shop</Link><Link href="/shop?category=Women" onClick={()=>setOpen(false)}>Women</Link><Link href="/shop?category=Men" onClick={()=>setOpen(false)}>Men</Link><Link href="/shop?category=Accessories" onClick={()=>setOpen(false)}>Accessories</Link><Link href="/#story" onClick={()=>setOpen(false)}>Our Story</Link>
   </nav>
   <div className="header-actions">
    <button className="icon-btn" onClick={()=>setSearchOpen(!searchOpen)} aria-label="Search" aria-expanded={searchOpen}><Search/></button>
    <Link href="/wishlist" className="icon-btn count-wrap" aria-label="Wishlist"><Heart/>{wish>0&&<i>{wish}</i>}</Link>
    <Link href="/cart" className="icon-btn count-wrap" aria-label="Cart"><ShoppingBag/>{cart>0&&<i>{cart}</i>}</Link>
   </div>
  </header>
  {searchOpen&&<div className="search-panel" role="search"><form onSubmit={submitSearch}><Search size={18}/><label className="sr-only" htmlFor="header-search">Search the collection</label><input id="header-search" autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search the collection"/><button type="submit" aria-label="Submit search"><ArrowRight size={18}/></button></form><button className="search-close" onClick={()=>setSearchOpen(false)} aria-label="Close search"><X size={18}/></button></div>}
 </>;
}
