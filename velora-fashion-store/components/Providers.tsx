"use client";
import { Provider } from "react-redux";
import { store, hydrate, type CartLine } from "@/lib/store";
import { useEffect } from "react";
import { products } from "@/lib/products";
export default function Providers({children}:{children:React.ReactNode}) {
  useEffect(()=>{
    try {
      const raw=localStorage.getItem("velora-store");
      if(raw) {
        const parsed=JSON.parse(raw);
        if(typeof parsed==="object" && parsed!==null) {
          const validCart: CartLine[] = (Array.isArray(parsed.cart)?parsed.cart:[]).flatMap((line:unknown): CartLine[] => {
            if(typeof line !== "object" || line === null) return [];
            const value=line as Record<string,unknown>;
            const productId=value.productId;
            const quantity=value.quantity;
            const size=value.size;
            const color=value.color;
            if(typeof productId!=="number"||!Number.isInteger(productId)||typeof quantity!=="number"||
               !Number.isFinite(quantity)||quantity<1||typeof size!=="string"||typeof color!=="string") return [];
            const product=products.find(item=>item.id===productId);
            if(!product || !product.sizes.includes(size) || !product.colors.includes(color)) return [];
            const normalized={productId,quantity:Math.min(10,Math.floor(quantity)),size,color};
            return [normalized];
          });
          const mergedCart = validCart.reduce<{productId:number;quantity:number;size:string;color:string}[]>((cart,line)=>{
            const existing=cart.find(item=>item.productId===line.productId&&item.size===line.size&&item.color===line.color);
            if(existing) existing.quantity=Math.min(10,existing.quantity+line.quantity);
            else cart.push({...line});
            return cart;
          },[]);
          store.dispatch(hydrate({
            cart: mergedCart,
            wishlist: (Array.isArray(parsed.wishlist)?parsed.wishlist:[]).filter((id:unknown): id is number => typeof id==="number" && products.some(product=>product.id===id))
          }));
        }
      }
    } catch (error) {
      console.warn("VELORA could not restore saved store preferences.", error);
    }
    const unsub=store.subscribe(()=>{ try { localStorage.setItem("velora-store",JSON.stringify(store.getState().shop)); } catch (error) { console.warn("VELORA could not save store preferences.", error); } });
    return ()=>unsub();
  },[]);
  return <Provider store={store}>{children}</Provider>;
}
