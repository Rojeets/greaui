import { Route, Routes } from 'react-router-dom';
import './App.css';

import Navbar from './components/navbar';
import Hero from './components/hero';
import Property from './components/property';
import References from './components/references';
import Agents from './components/agents';
import About from './components/about';
import Footer from './components/footer';
import PropertyDetails from './components/propertyDetails';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/property" element={<Property />} />
        <Route path="/agent" element={<Agents />} />
        <Route path="/contact" element={<div>Contact Page</div>} />
        <Route path="/service" element={<div>Service Page</div>} />
        <Route path="/reference" element={<References />} />
        <Route path="/about" element={<About />} />
        <Route path="/property/:id" element={<PropertyDetails />} />
        <Route path="*" element={<div>404 Not Found</div>} />
      </Routes >
      <Footer />
    </>
  );
}

export default App;
