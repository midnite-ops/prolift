import prolift from '../assets/prolift-logo.png';
import '../styles/components/header.scss'
function Header(){
    return(
        <div className="header">
            <div className="logo">
                <img src={prolift} alt="prolift-logo" />
            </div>
            <div className="header-links">
                <ul>
                    <li>About</li>
                    <li>Membership</li>
                    <li>FAQ</li>
                    <li>Contact</li>
                </ul>
                <button>Join Us</button>
            </div>
        </div>
    )
}
export default Header