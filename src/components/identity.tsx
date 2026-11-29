import Image from 'next/image';
import Link from 'next/link';
import {existsSync} from 'node:fs';
import {Shield,BookOpen} from 'lucide-react';
import {name,media,nav} from '@/data/site';
export const hasAsset=(path:string)=>existsSync(`${process.cwd()}/public${path}`);
export function Brand(){return <Link className="identity" href="/" aria-label={`${name} home`}>{hasAsset(media.logo)?<Image src={media.logo} alt="" width={44} height={48}/>:<span className="crest" aria-hidden><Shield/><BookOpen/></span>}<span className="brand-words"><strong>SRNG Sampannappa</strong><small>BOYS HOSTEL</small></span></Link>}
export function Footer(){return <footer className="footer"><div className="wrap"><div className="footergrid"><div><Brand/><p>A place to grow through learning, shared responsibility and community.</p></div><div className="footnav"><b className="caption">Explore</b>{nav.slice(1).map(([n,p])=><Link key={p} href={p}>{n}</Link>)}</div><div><b className="caption">Stay connected</b><p>Verified contact details and official social channels will be published here.</p><Link className="textlink" href="/contact">Contact the hostel →</Link></div></div><div className="footbase"><span>© {new Date().getFullYear()} {name}</span><Link href="/privacy">Privacy policy</Link><a href="#top">Back to top ↑</a></div></div></footer>}
