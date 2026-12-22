import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Approach from './components/Approach';
import WhereToBegin from './components/WhereToBegin';
import HowWeCanHelp from './components/HowWeCanHelp';
import WellbeingBento from './components/WellbeingBento';
import Pricing from './components/Pricing';
import Journal from './components/Journal';
import FAQ from './components/FAQ';
import BottomCTA from './components/BottomCTA';
import Footer from './components/Footer';
import ActionModal from './components/ActionModal';

export default function App() {
  const [modal, setModal] = useState(null);

  return (
    <div className="min-h-screen bg-white text-[#0f172a]">
      <Navbar onOpenModal={setModal} />
      <main>
        <Hero />
        <Approach />
        <WhereToBegin onOpenModal={setModal} />
        <HowWeCanHelp />
        <WellbeingBento onOpenModal={setModal} />
        <Pricing onOpenModal={setModal} />
        <Journal onOpenModal={setModal} />
        <FAQ />
        <BottomCTA onOpenModal={setModal} />
      </main>
      <Footer />
      <ActionModal key={modal?.title ?? 'closed'} modal={modal} onClose={() => setModal(null)} />
    </div>
  );
}
