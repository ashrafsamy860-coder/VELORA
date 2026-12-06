"use client";
import Link from "next/link";
import { useState } from "react";
export default function Footer(){
 const [subscribed,setSubscribed]=useState(false);
 return <footer className="footer">
 <div className="footer-main"><div><Link href="/" className="logo footer-logo">VELORA<span>.</span></Link><p>Thoughtful pieces. Timeless style.<br/>Designed for the way you live.</p></div>
 <div><h4>EXPLORE</h4><Link href="/shop">Shop all</Link><Link href="/shop?category=Women">Women</Link><Link href="/shop?category=Men">Men</Link><Link href="/shop?category=Accessories">Accessories</Link></div>
 <div><h4>HELP</h4><Link href="/account">My account</Link><Link href="/checkout">Shipping & returns</Link><Link href="/account">Contact us</Link><Link href="/admin">Store dashboard</Link></div>
 <div className="newsletter"><h4>THE VELORA EDIT</h4><p>New arrivals, thoughtful edits and a little inspiration.</p>{subscribed?<p role="status" className="inline-success">Thank you for joining the VELORA edit.</p>:<form onSubmit={(e)=>{e.preventDefault();setSubscribed(true);}}><label className="sr-only" htmlFor="footer-email">Email address</label><input id="footer-email" type="email" placeholder="Your email address" required/><button type="submit">JOIN</button></form>}</div></div>
 <div className="footer-bottom"><span>© 2026 VELORA. All rights reserved.</span><span>Instagram &nbsp; Pinterest &nbsp; Facebook</span><span>Made with intention.</span></div>
 </footer>}
