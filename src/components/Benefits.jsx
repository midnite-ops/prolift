import benefitsImage from '../assets/woman-lifting.avif';
import '../styles/components/benefits.scss';
import BenefitsBoxes from './BenefitsBoxes';
function Benefits(){
    return(
        <div className="benefits">
            <div className="benefits-header">
                <h3>About</h3>
                <h1>Experience the <span>Best in Fitness:</span> Here's Why?</h1>
                <p>
                    From strength training to endurance and recovery, we’ve got the skills, energy, and passion to keep you moving forward every single day.
                </p>
            </div>
            <div className="benefits-content">
                <div className="benefits-image">
                    <img src={benefitsImage} alt="an image of a woman in the gym" />
                </div>
                <BenefitsBoxes />
            </div>
        </div>
    )
}

export default Benefits