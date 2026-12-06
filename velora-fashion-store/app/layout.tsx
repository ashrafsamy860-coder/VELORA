import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
export const metadata:Metadata={
 title:{default:"VELORA — Timeless Fashion",template:"%s | VELORA"},
 description:"Thoughtful pieces. Timeless style. Discover the VELORA collection.",
 metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000"),
 openGraph:{type:"website",siteName:"VELORA",title:"VELORA — Timeless Fashion",description:"Considered essentials and timeless fashion."},
 robots:{index:true,follow:true},
 icons:{icon:"/favicon.svg"}
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en" data-scroll-behavior="smooth"><body><Providers><div className="site-shell"><Header/><main>{children}</main><Footer/></div></Providers></body></html>;
}
