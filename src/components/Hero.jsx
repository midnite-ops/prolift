import '../styles/components/hero.scss';
import Header from './Header';

function Hero(){
    return(
        <div className="hero">
            <Header />
            <div className='hero-intro'>
                <div>
                    <h1>PUSH PAST YOUR LIMITS AND GO BEYOND</h1>
                    <p>
                        From personalized coaching to high‑energy group classes—everything you need to crush your goals under one roof.
                    </p>
                </div>
                <button>Start your journey</button>
            </div>
        </div>
    )
}

export default Hero