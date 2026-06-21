import { Suspense, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import Loader from "./components/shared/Loader";
import Navbar from "./components/shared/Navbar";
import Footer from "./components/shared/Footer";
import CustomCursor from "./components/shared/CustomCursor";
import FloatingPetals from "./components/shared/FloatingPetals";
import ScrollProgress from "./components/shared/ScrollProgress";
import MusicPlayer from "./components/shared/MusicPlayer";
import { LenisProvider } from "./lib/lenis-provider";

import Home from "./pages/Home";
import OurStory from "./pages/OurStory";
import BrideGroom from "./pages/BrideGroom";
import Events from "./pages/Events";
import Gallery from "./pages/Gallery";
import Venue from "./pages/Venue";
import RSVP from "./pages/RSVP";
import Family from "./pages/Family";
import Wishes from "./pages/Wishes";
import Contact from "./pages/Contact";

/**
 * Layout shell that wraps every page with navigation, footer,
 * ambient effects and animated route transitions.
 */
function AppShell() {
  const location = useLocation();
  return (
    <div className="relative min-h-screen overflow-hidden bg-ivory-50 text-elegantblack-900">
      <FloatingPetals />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <AnimatePresence mode="wait">
        <Suspense fallback={null}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/our-story" element={<OurStory />} />
            <Route path="/bride-groom" element={<BrideGroom />} />
            <Route path="/events" element={<Events />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/venue" element={<Venue />} />
            <Route path="/rsvp" element={<RSVP />} />
            <Route path="/family" element={<Family />} />
            <Route path="/wishes" element={<Wishes />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </AnimatePresence>
      <Footer />
      <MusicPlayer />
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2400);
    return () => clearTimeout(t);
  }, []);

  return (
    <BrowserRouter>
      <LenisProvider>
        <Loader />
        {!loading && (
          <AnimatePresence mode="wait">
            <AppShell />
          </AnimatePresence>
        )}
      </LenisProvider>
    </BrowserRouter>
  );
}
