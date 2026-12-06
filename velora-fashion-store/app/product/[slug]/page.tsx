"use client";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart, Minus, Plus, ArrowLeft, ShoppingBag } from "lucide-react";
import { products, money } from "@/lib/products";
import { addToCart, toggleWishlist, RootState, MAX_CART_QUANTITY } from "@/lib/store";
import { useDispatch, useSelector } from "react-redux";
import ProductCard from "@/components/ProductCard";
const useImageFallback=(event:React.SyntheticEvent<HTMLImageElement>)=>{
 event.currentTarget.onerror=null;
 event.currentTarget.src="/favicon.svg";
};
export default function ProductDetail(){
 const params=useParams<{slug:string}>(); const router=useRouter(); const p=products.find(x=>x.slug===params.slug);
 const [size,setSize]=useState(p?.sizes[0]||"M"); const [color,setColor]=useState(p?.colors[0]||"#222"); const [qty,setQty]=useState(1); const [tab,setTab]=useState("description");
 useEffect(()=>{
  setSize(p?.sizes[0]||"M");
  setColor(p?.colors[0]||"#222");
  setQty(1);
  setTab("description");
 },[p]);
 const dispatch=useDispatch(); const liked=useSelector((s:RootState)=>p?s.shop.wishlist.includes(p.id):false);
 if(!p)return <div className="container page-pad"><h1>Piece not found.</h1><button className="btn btn-dark" onClick={()=>router.push("/shop")}>BACK TO SHOP</button></div>;
 const related=products.filter(x=>x.category===p.category&&x.id!==p.id).slice(0,3);
 return <div className="container page-pad"><button className="back-link" onClick={()=>router.back()}><ArrowLeft size={15}/> BACK TO COLLECTION</button><div className="detail-layout"><div className="detail-gallery"><img className="detail-main-img" src={p.image} alt={p.name} onError={useImageFallback}/>{p.images.slice(1).map((im,i)=><img key={i} src={im} alt={p.name} onError={useImageFallback}/>)}</div><div className="detail-info"><span className="eyebrow">{p.category.toUpperCase()} / VELORA ESSENTIALS</span><h1>{p.name}</h1><div className="rating">★★★★★ <span>{p.rating} ({p.reviews} reviews)</span></div><div className="detail-price">{money(p.price)} {p.oldPrice&&<del>{money(p.oldPrice)}</del>}</div><p className="detail-description">{p.description}</p><div className="option-block"><div className="option-label">COLOR <span>{color}</span></div> <div className="swatches">{p.colors.map(c=><button key={c} aria-label={`Color ${c}`} aria-pressed={color===c} className={color===c?"swatch selected":"swatch"} style={{background:c}} onClick={()=>setColor(c)}/>)}</div></div> <div className="option-block"><div className="option-label" id="size-guide">SELECT SIZE <span>STANDARD FIT</span></div><div className="size-options">{p.sizes.map(s=><button className={size===s?"selected":""} aria-pressed={size===s} key={s} onClick={()=>setSize(s)}>{s}</button>)}</div></div> <div className="purchase-row"><div className="quantity"><button aria-label="Decrease quantity" disabled={qty<=1} onClick={()=>setQty(Math.max(1,qty-1))}><Minus size={14}/></button><span aria-live="polite">{qty}</span><button aria-label="Increase quantity" disabled={qty>=MAX_CART_QUANTITY} onClick={()=>setQty(Math.min(MAX_CART_QUANTITY,qty+1))}><Plus size={14}/></button></div><button className="btn btn-dark add-cart" onClick={()=>{dispatch(addToCart({productId:p.id,quantity:qty,size,color}));router.push("/cart");}}><ShoppingBag size={17}/> ADD TO BAG</button><button className={`detail-wish ${liked?"liked":""}`} aria-label={liked?"Remove from wishlist":"Add to wishlist"} aria-pressed={liked} onClick={()=>dispatch(toggleWishlist(p.id))}><Heart fill={liked?"currentColor":"none"}/></button></div><div className="detail-promises"><p>✓ Complimentary delivery on orders over EGP 3,000</p><p>✓ Easy returns within 14 days</p><p>✓ Secure checkout</p></div><div className="detail-tabs"> <div role="tablist" aria-label="Product information"><button role="tab" aria-selected={tab==="description"} className={tab==="description"?"active":""} onClick={()=>setTab("description")}>DETAILS</button><button role="tab" aria-selected={tab==="care"} className={tab==="care"?"active":""} onClick={()=>setTab("care")}>CARE</button></div><p>{tab==="description"?p.details.join(" · "):"Please follow the care label on your garment to keep your piece looking its best."}</p></div></div></div><section className="section"><div className="section-heading"><h2>You may also <em>like.</em></h2></div><div className="product-grid">{related.map(x=><ProductCard key={x.id} product={x}/>)}</div></section></div>
}
