import { useState } from 'react';
import { Preloader } from './components/ui/Preloader';
import { Navigation } from './components/layout/Navigation';
import { Footer } from './components/layout/Footer';

// Modals
import { BookingModal } from './components/booking/BookingModal';
import { CartDrawer } from './components/shop/CartDrawer';
import { AdminDashboardModal } from './components/admin/AdminDashboardModal';
import { SEODashboardModal } from './components/seo/SEODashboardModal';

// Views
import { HomeView } from './views/HomeView';
import { ProgramsView } from './views/ProgramsView';
import { ProgramDetailView } from './views/ProgramDetailView';
import { TimetableView } from './views/TimetableView';
import { StudioHireView } from './views/StudioHireView';
import { ShopView } from './views/ShopView';
import { MembershipsView } from './views/MembershipsView';
import { GiftCardsView } from './views/GiftCardsView';
import { EventsView } from './views/EventsView';
import { AboutView } from './views/AboutView';
import { JournalView } from './views/JournalView';
import { GalleryView } from './views/GalleryView';
import { ContactView } from './views/ContactView';
import { NotFoundView } from './views/NotFoundView';

// Types & Mock
import type { CartItem, ShopProduct, TimetableSlot } from './types/studio';
import { PRODUCTS, TIMETABLE } from './data/mockData';

export function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentView, setCurrentView] = useState('home');
  const [viewParams, setViewParams] = useState<any>(null);

  // Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { product: PRODUCTS[0], quantity: 1 }
  ]);
  const [cartOpen, setCartOpen] = useState(false);

  // Modals State
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSlot, setBookingSlot] = useState<TimetableSlot | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [seoOpen, setSeoOpen] = useState(false);

  // Scroll to top on navigation change
  const handleNavigate = (view: string, params?: any) => {
    setCurrentView(view);
    setViewParams(params || null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBooking = (slot?: TimetableSlot) => {
    setBookingSlot(slot || TIMETABLE[0]);
    setBookingOpen(true);
  };

  const handleAddToCart = (product: ShopProduct) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, qty: number) => {
    setCartItems(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity: qty } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#121316] font-sans selection:bg-[#5F6450] selection:text-white flex flex-col justify-between">
      
      {/* 1. Cinematic Preloader Experience */}
      {isLoading && (
        <Preloader onComplete={() => setIsLoading(false)} />
      )}

      {/* Main Content Area */}
      <div>
        {/* 2. Floating Header Navigation */}
        <Navigation
          currentView={currentView}
          onNavigate={handleNavigate}
          cartCount={totalCartCount}
          onOpenCart={() => setCartOpen(true)}
          onOpenBooking={() => handleOpenBooking()}
          onOpenAdmin={() => setAdminOpen(true)}
          onOpenSEO={() => setSeoOpen(true)}
        />

        {/* 3. Render Current Active View */}
        <main className="transition-opacity duration-300">
          {currentView === 'home' && (
            <HomeView
              onNavigate={handleNavigate}
              onOpenBooking={handleOpenBooking}
            />
          )}

          {currentView === 'programs' && (
            <ProgramsView
              onNavigate={handleNavigate}
              onOpenBooking={handleOpenBooking}
              initialFilter={viewParams?.filter || 'all'}
            />
          )}

          {currentView === 'program-detail' && (
            <ProgramDetailView
              programId={viewParams?.id || 'aerial-silks-foundations'}
              onNavigate={handleNavigate}
              onOpenBooking={handleOpenBooking}
            />
          )}

          {currentView === 'timetable' && (
            <TimetableView
              onOpenBooking={handleOpenBooking}
            />
          )}

          {currentView === 'studio-hire' && (
            <StudioHireView />
          )}

          {currentView === 'shop' && (
            <ShopView
              onAddToCart={handleAddToCart}
            />
          )}

          {currentView === 'memberships' && (
            <MembershipsView
              onOpenBooking={() => handleOpenBooking()}
            />
          )}

          {currentView === 'gift-cards' && (
            <GiftCardsView />
          )}

          {currentView === 'events' && (
            <EventsView
              onOpenBooking={() => handleOpenBooking()}
            />
          )}

          {currentView === 'about' && (
            <AboutView />
          )}

          {currentView === 'journal' && (
            <JournalView
              onNavigate={handleNavigate}
            />
          )}

          {currentView === 'gallery' && (
            <GalleryView />
          )}

          {currentView === 'contact' && (
            <ContactView />
          )}

          {![
            'home', 'programs', 'program-detail', 'timetable', 'studio-hire',
            'shop', 'memberships', 'gift-cards', 'events', 'about', 'journal',
            'gallery', 'contact'
          ].includes(currentView) && (
            <NotFoundView onNavigate={handleNavigate} />
          )}
        </main>
      </div>

      {/* 4. Luxury Editorial Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenAdmin={() => setAdminOpen(true)}
        onOpenSEO={() => setSeoOpen(true)}
      />

      {/* 5. Interactive Modals & Drawers */}
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        preSelectedSlot={bookingSlot}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onNavigate={handleNavigate}
      />

      <AdminDashboardModal
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
      />

      <SEODashboardModal
        isOpen={seoOpen}
        onClose={() => setSeoOpen(false)}
      />
    </div>
  );
}

export default App;
