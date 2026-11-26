import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = {title:'VIVA Family Salon | Hair, Beauty & Grooming',description:'Discover Viva Family Salon. Explore our salon and enquire about your next hair, beauty or grooming appointment.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
