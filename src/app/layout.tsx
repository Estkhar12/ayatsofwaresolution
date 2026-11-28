import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AiChatBot from '@/components/AiChatBot';

export const metadata: Metadata = {
  title: 'Ayat Software Solution | Smart Software Solutions for a Better Tomorrow',
  description: 'We help businesses transform ideas into powerful digital solutions with modern technologies and exceptional design. Web Development, Mobile Apps, AI/ML, and Cloud Solutions.',
  icons: {
    icon: '/favicon.svg',
  },  
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-white text-slate-900 min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <AiChatBot />
      </body>
    </html>
  );
}
