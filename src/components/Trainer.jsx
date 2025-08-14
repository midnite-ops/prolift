import trainerImage from '../assets/coach.jpg';
import womanLifting from '../assets/woman-lifting-2.jpg';
import '../styles/components/trainer.scss'
function Trainer(){
    return(
        <div className="trainer">
            <div className="trainer-info pro">
                <h1>Meet Our Expert Trainer</h1>
                <div className='trainer-info-div'>
                    <div className='trainer-text'>
                        <h3>Kevin2Tite</h3>
                        <p>
                            With over 7 years of experience in personal training, Coach Kevin is passionate about helping you crush your fitness goals — one rep at a time. Known for his high-energy sessions, tailored programs, and no-excuses mindset, he’s here to challenge you, support you, and celebrate your wins. Whether you're training for strength, endurance, or total body transformation, Daniel’s got your back every step of the way.
                        </p>
                        <div>Read more</div>
                    </div>
                    <div className='trainer-image'>
                        <img src={trainerImage} alt="an image of a trainer" />
                    </div>
                </div>
            </div>
            <div className="trainer-testimonies pro">
                <h1>Client's Success Story</h1>
                <div className='trainer-info-div'>
                    <div className='trainer-text'>
                        <h3>Sarah</h3>
                        <p>
                            Sarah, a client of kevin's, lost 50 pounds and significantly improved her overall health and fitness level within a year HEr story os a testamentt to the effectiveness of personalized training and dedication.
                        </p>
                        <div>Read more</div>
                    </div>
                    <div className='trainer-image'>
                        <img src={womanLifting} alt="an image of a trainer" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Trainer;