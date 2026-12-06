"use client";
import Link from "next/link";
import { useSelector } from "react-redux";
import { RootState } from "@/lib/store";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
export default function Wishlist(){const ids=useSelector((s:RootState)=>s.shop.wishlist);const saved=products.filter(p=>ids.includes(p.id));return <div className="container page-pad"><div className="page-intro compact"><span className="eyebrow">YOUR EDIT</span><h1>Saved <em>pieces.</em></h1><p>A little collection of things you love.</p></div>{saved.length?<div className="product-grid shop-grid">{saved.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<div className="empty-state"><div className="empty-icon">♡</div><h2>Nothing saved. Yet.</h2><p>Keep the pieces you love close at hand.</p><Link className="btn btn-dark" href="/shop">DISCOVER VELORA</Link></div>}</div>}
