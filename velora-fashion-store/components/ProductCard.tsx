"use client";
import Link from "next/link";
import { Heart, ArrowUpRight } from "lucide-react";
import { Product, money } from "@/lib/products";
import { useDispatch, useSelector } from "react-redux";
import { RootState, toggleWishlist } from "@/lib/store";
export default function ProductCard({product}:{product:Product}){
 const dispatch=useDispatch(); const liked=useSelector((s:RootState)=>s.shop.wishlist.includes(product.id));
 return <article className="product-card">
  <div className="product-image-wrap"><Link href={`/product/${product.slug}`}><img src={product.image} alt={product.name} loading="lazy" onError={(event)=>{event.currentTarget.onerror=null;event.currentTarget.src="/favicon.svg";}}/></Link>
   {product.badge&&<span className="product-badge">{product.badge}</span>}
   <button className={`wish-btn ${liked?"liked":""}`} onClick={()=>dispatch(toggleWishlist(product.id))} aria-label={liked?"Remove from wishlist":"Add to wishlist"} aria-pressed={liked}><Heart size={19} fill={liked?"currentColor":"none"}/></button>
   <Link className="quick-add" href={`/product/${product.slug}`}>VIEW PRODUCT <ArrowUpRight size={15}/></Link>
  </div>
  <div className="product-info"><div><span className="product-category">{product.category}</span><Link href={`/product/${product.slug}`} className="product-name">{product.name}</Link></div><div className="price">{money(product.price)} {product.oldPrice&&<del>{money(product.oldPrice)}</del>}</div></div>
  <div className="rating">★★★★★ <span>({product.reviews})</span></div>
 </article>
}
