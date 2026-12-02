import type { Metadata } from 'next';
import './globals.css';
export const metadata:Metadata={title:'Advance the Mission | Bible Davids Ministries',description:'The $50,000 seed campaign to strengthen the work of Bible Davids Ministries.',robots:{index:false,follow:false}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>;}
