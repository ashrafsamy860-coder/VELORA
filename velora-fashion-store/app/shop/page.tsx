"use client";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
function ShopContent(){
 const [category,setCategory]=useState("All");
 const searchParams=useSearchParams();
 useEffect(()=>{
  const value=searchParams.get("category");
  setCategory(value&&["Women","Men","Accessories"].includes(value)?value:"All");
  setQuery(searchParams.get("search")||"");
 },[searchParams]); const [sort,setSort]=useState("featured"); const [query,setQuery]=useState(""); const [max,setMax]=useState(4000); const [filterOpen,setFilterOpen]=useState(false);
 const normalizedQuery=query.trim().toLowerCase();
 const filtered=useMemo(()=>products.filter(p=>(category==="All"||p.category===category)&&[p.name,p.category,p.description].join(" ").toLowerCase().includes(normalizedQuery)&&p.price<=max).sort((a,b)=>sort==="low"?a.price-b.price:sort==="high"?b.price-a.price:sort==="featured"?b.reviews-a.reviews:0),[category,sort,normalizedQuery,max]);
 return <div className="container page-pad"><div className="page-intro"><span className="eyebrow">THE VELORA COLLECTION</span><h1>Find your <em>form.</em></h1><p>Pieces to wear on repeat. Made to move with you.</p></div>
 <div className="shop-toolbar"><div className="category-tabs">{["All","Women","Men","Accessories"].map(c=><button className={category===c?"active":""} aria-pressed={category===c} onClick={()=>setCategory(c)} key={c}>{c}</button>)}</div><div className="toolbar-right"><label className="sr-only" htmlFor="shop-search">Search pieces</label><input id="shop-search" className="search-input" placeholder="Search pieces..." value={query} onChange={e=>setQuery(e.target.value)}/><button className="filter-trigger" aria-expanded={filterOpen} onClick={()=>setFilterOpen(!filterOpen)}><SlidersHorizontal size={16}/> Filter</button><label className="sr-only" htmlFor="shop-sort">Sort products</label><select id="shop-sort" value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div></div>
 {filterOpen&&<div className="filter-panel"><label>Maximum price: EGP {max.toLocaleString()}<input type="range" min="500" max="4000" step="100" value={max} onChange={e=>setMax(Number(e.target.value))}/></label><button onClick={()=>{setMax(4000);setCategory("All");setQuery("");}}>Reset filters <X size={14}/></button></div>}
 <div className="result-line">{filtered.length} PIECES <span>CURATED FOR YOU</span></div>
 {filtered.length?<div className="product-grid shop-grid">{filtered.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<div className="empty-state"><h2>No pieces found.</h2><p>Try adjusting your search or filters.</p><button className="btn btn-dark" onClick={()=>{setQuery("");setCategory("All");setMax(4000);}}>CLEAR FILTERS</button></div>}
 </div>
}

export default function Shop() {
 return <Suspense fallback={<div className="container page-pad">Loading collection...</div>}><ShopContent /></Suspense>;
}
