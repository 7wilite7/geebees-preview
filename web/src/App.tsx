import { CartProvider } from '@/store/cart';
import type { Page } from '@/lib/nav';
import { homeHash } from '@/lib/nav';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { OrderSheet } from '@/components/layout/OrderSheet';
import { MobileBar, Toast } from '@/components/layout/Bits';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { DishLoop, Hero } from '@/sections/Hero';
import { BoxBuilder } from '@/sections/Box';
import { MenuBoard, StartHere } from '@/sections/Menu';
import { Allergens, Bubbles, CateringTeaser, Delivery, HowItWorks } from '@/sections/Info';
import { CateringPage } from '@/pages/Catering';
import { KildarePage, NotFound, PolicyPage, StoryPage } from '@/pages/Other';
import { href } from '@/lib/nav';

function Home() {
  return (
    <>
      <Hero />
      <DishLoop />
      <BoxBuilder />
      <StartHere />
      <MenuBoard />
      <HowItWorks />
      <Delivery />
      <Bubbles picks={[0, 2, 3, 6]} sub={<>Messages from our Instagram, shared without names. <a className="font-bold text-yellow underline underline-offset-4" href={href('story')}>Read them all</a>.</>} />
      <CateringTeaser />
      <Allergens />
    </>
  );
}

export function App({ page }: { page: Page }) {
  const body = {
    home: <Home />, catering: <CateringPage />, story: <StoryPage />, kildare: <KildarePage />,
    terms: <PolicyPage which="terms" />, privacy: <PolicyPage which="privacy" />, cookies: <PolicyPage which="cookies" />, '404': <NotFound />
  }[page];
  return (
    <CartProvider>
      <a href="#main" className="skip rounded-full bg-yellow px-4 py-2 font-bold text-plum">Skip to content</a>
      <SmoothScroll />
      <Header page={page} />
      <main id="main" tabIndex={-1} className="overflow-x-clip outline-none">{body}</main>
      <Footer page={page} />
      <MobileBar />
      <Toast />
      <OrderSheet menuHref={homeHash(page, 'menu')} />
    </CartProvider>
  );
}
