import type {Metadata,Viewport} from 'next';
import {Cormorant_Garamond,Inter} from 'next/font/google';
import {Header} from '@/components/header';
import {Brand,Footer} from '@/components/identity';
import {name} from '@/data/site';
import './globals.css';
const display=Cormorant_Garamond({subsets:['latin'],weight:['400','500','600'],style:['normal','italic'],variable:'--display',display:'swap'});
const sans=Inter({subsets:['latin'],weight:['400','500','600','700'],variable:'--sans',display:'swap'});
export const metadata:Metadata={title:{default:name,template:`%s | ${name}`},description:'Discover the legacy, residential life and community of SRNG Sampannappa Boys Hostel.',openGraph:{type:'website',siteName:name}};
export const viewport:Viewport={themeColor:'#f7f5ef'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" className={`${display.variable} ${sans.variable}`}><body id="top"><a href="#main" className="skip">Skip to content</a><Header><Brand/></Header><main id="main">{children}</main><Footer/></body></html>}
