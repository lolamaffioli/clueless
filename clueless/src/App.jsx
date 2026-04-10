import Navbar from './componentes/Navbar/Navbar';
import Hero from './componentes/Hero/Hero';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Hero />
      </main>
    </div>
  );
}

export default App;
