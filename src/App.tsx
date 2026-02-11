import Hero from './components/Hero';
import PortfolioPreview from './components/PortfolioPreview';
import About from './components/About';
import Highlights from './components/Highlights';
import VideoReel from './components/VideoReel';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <PortfolioPreview />
      <About />
      <Highlights />
      <VideoReel />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
