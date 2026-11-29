'use client';
import {useEffect,useState,useRef} from 'react';
import {usePathname} from 'next/navigation';
import Link from 'next/link';
import {Menu,X} from 'lucide-react';
import {nav} from '@/data/site';
export function Header({children}:{children:React.ReactNode}){const path=usePathname(),[open,setOpen]=useState(false),[scrolled,setScrolled]=useState(false);const trigger=useRef<HTMLButtonElement>(null);useEffect(()=>{const scroll=()=>setScrolled(window.scrollY>6);scroll();window.addEventListener('scroll',scroll,{passive:true});return()=>window.removeEventListener('scroll',scroll)},[]);useEffect(()=>{setOpen(false)},[path]);return <header className={'mast'+(scrolled?' scrolled':'')} onKeyDown={e=>{if(e.key==='Escape'&&open){setOpen(false);trigger.current?.focus()}}}><div className="wrap bar">{children}<button ref={trigger} className="menu" aria-expanded={open} aria-controls="site-nav" aria-label={open?'Close navigation':'Open navigation'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><nav id="site-nav" aria-label="Main navigation" className={'nav'+(open?' open':'')}>{nav.map(([label,url])=><Link key={url} href={url} aria-current={url===path?'page':undefined} onClick={()=>setOpen(false)}>{label}</Link>)}</nav></div></header>}
