import './styles/app.scss';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import Trainer from './components/Trainer';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
function App() {

  return (
    <>
      <div className="app">
        <Hero />
        <main style={{padding: '0px 50px'}}>
          <Benefits />
          <Trainer />
          <Pricing />
          <Footer />
        </main>
      </div>
    </>
  )
}

export default App
