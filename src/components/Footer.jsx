import '../styles/components/footer.scss'
import prolift from '../assets/prolift-logo.png';
function Footer(){
    return(
        <footer className="footer">
            <div className="top">
                <h2>Ready To Grow?</h2>
                <p>Take the first step towards a stronger, healthier you by claiming your one week free membership Prolift. Experience our state of the art facilities, join our energizing classes and see why Prolift is perfect place to reach your fitness goals.</p>
                <button>Get free trial</button>
            </div>
            <div className="bottom">
                <div className='left'>
                    <img src={prolift} alt="prolift logo" loading='lazy'/>
                </div>
                <div className='center'>
                   <a href="">Services</a>
                   <a href="">About Us</a>
                   <a href="">Trainers</a>
                </div>
                <div className='right'>
                    <p>prolift@gmail.com</p>
                    <a href="">Contact Us</a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;