import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { InquiryModal } from './components/InquiryModal';
import { ScrollToTop } from './components/ScrollToTop';
import { OverviewPage } from './pages/OverviewPage';
import { WeddingsPage } from './pages/WeddingsPage';
import { CorporatePage } from './pages/CorporatePage';

interface ModalState {
  isOpen: boolean;
  variant: 'wedding' | 'corporate';
  guests: number;
  subject: string;
}

export function App() {
  const [modal, setModal] = useState<ModalState>({
    isOpen: false,
    variant: 'wedding',
    guests: 180,
    subject: '',
  });

  const openModal = (variant: 'wedding' | 'corporate', guests = 180, subject = '') => {
    setModal({ isOpen: true, variant, guests, subject });
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col">
        <Navbar
          onOpenInquiry={(variant) => openModal(variant, variant === 'wedding' ? 180 : 250)}
        />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<OverviewPage />} />
            <Route
              path="/weddings"
              element={
                <WeddingsPage
                  onOpenWeddingInquiry={({ guests, coupleNames }) =>
                    openModal('wedding', guests, coupleNames)
                  }
                />
              }
            />
            <Route
              path="/corporate"
              element={
                <CorporatePage
                  onOpenCorporateInquiry={({ guests, organization }) =>
                    openModal('corporate', guests, organization)
                  }
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />

        <InquiryModal
          key={`${modal.variant}-${modal.guests}-${modal.subject}-${modal.isOpen}`}
          isOpen={modal.isOpen}
          variant={modal.variant}
          defaultGuests={modal.guests}
          defaultCoupleOrOrg={modal.subject}
          onClose={() => setModal((prev) => ({ ...prev, isOpen: false }))}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
