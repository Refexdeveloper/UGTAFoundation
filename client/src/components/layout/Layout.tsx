import type { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import DonateFab from '../common/DonateFab';
import ScrollTop from '../common/ScrollTop';
import TextRise from '../common/TextRise';

type LayoutProps = { children: ReactNode };

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
      <DonateFab />
      <ScrollTop />
      <TextRise />
    </div>
  );
}
