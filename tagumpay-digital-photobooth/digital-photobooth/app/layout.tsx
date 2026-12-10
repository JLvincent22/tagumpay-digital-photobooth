import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Tagumpay Digital Photobooth', description: 'Capture a moment. Keep it forever.' };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en"><body>{children}</body></html>; }
