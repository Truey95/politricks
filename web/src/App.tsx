import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Placeholder routes for others */}
        <Route path="/events" element={<div className="pt-48 pb-24 text-center"><h1>Events</h1></div>} />
        <Route path="/blog" element={<div className="pt-48 pb-24 text-center"><h1>Blog</h1></div>} />
        <Route path="/shipping" element={<div className="pt-48 pb-24 text-center"><h1>Shipping</h1></div>} />
        <Route path="/privacy" element={<div className="pt-48 pb-24 text-center"><h1>Privacy</h1></div>} />
        <Route path="/terms" element={<div className="pt-48 pb-24 text-center"><h1>Terms</h1></div>} />
      </Routes>
      <Footer />
      <button className="snipcart-checkout fixed bottom-6 left-48 z-[100] bg-[#111] border border-[#ff0000]/40 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition-transform flex items-center gap-2">
        <iconify-icon icon="lucide:shopping-cart" className="text-xl"></iconify-icon>
        <span>Cart</span>
        <span className="snipcart-items-count bg-[#ff0000] text-black text-xs px-2 py-0.5 rounded-full ml-1">0</span>
      </button>
    </Router>
  );
}

export default App;
