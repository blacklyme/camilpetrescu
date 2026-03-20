import './App.css';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FamilyTree from './components/FamilyTree';
import BiographySection from './components/BiographySection';
import LiteraryWorks from './components/LiteraryWorks';
import HistorianSection from './components/HistorianSection';
import LegacySection from './components/LegacySection';

function App() {
  return (
    <div className="App">
      <Navbar />
      <HeroSection />
      <FamilyTree />
      <BiographySection />
      <LiteraryWorks />
      <HistorianSection />
      <LegacySection />
    </div>
  );
}

export default App;
