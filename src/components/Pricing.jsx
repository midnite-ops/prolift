import '../styles/components/pricing.scss';
import checkmark from '../assets/checkmark.svg';
function Pricing(){
    const plans =[
        {
            title: 'Basic',
            price: '$19.99',
            subtitle: 'Essential package for regular workouts',
            features: [
                'Access to gym facilities',
                '1 personal training session per month',
                'Group classes',
            ]
        },
        {
            title: 'Pro',
            price: '$59.99',
            subtitle: 'Comprehensive package for serious athletes',
            features: [
                'Access to gym facilities',
                '8 personal training sessions per month',
                'Unlimited group classes',
                'Nutrition plan',
                '24/7 gym access',
            ]
        },
        {
            title: 'Premium',
            price: '$39.99',
            subtitle: 'Enhanced package for dedicated fitness enthusiasts',
            features: [
                'Access to gym facilities',
                '4 personal training sessions per month',
                'Unlimited group classes',
                'Nutrition plan',
            ]
        }
        
    ]
    return(
        <section id="pricing" className="pricing">
            <div className='pricing-header'>
                <p className="lead">Choose what suits you</p>
                <h2>Flexible <span style={{color: '#D32F2F'}}>Plans</span> for Every Goal</h2>
            </div>

            <div className="plans">
                {plans.map((plan, index) => (
                    <div className={`item ${plan.title === 'Pro' ? 'red-bg' : ''}`} key={index}>
                        <div className="top text-center">
                            <h2>{plan.title}</h2>
                        </div>
                        <div className="center">
                            <div className='center-title'>
                                <h3>{plan.price}<span>/monthly</span> </h3>
                                <p>{plan.subtitle}</p>
                            </div>
                            <div className='center-list'>
                                <h5>WHAT YOU GET</h5>
                                <ul>
                                    <li>
                                        <img src={checkmark} alt="a checkmark" />
                                        {plan.features[0]}
                                    </li>
                                    <li>
                                        <img src={checkmark} alt="a checkmark" />
                                        {plan.features[1]}
                                    </li>
                                    <li>
                                        <img src={checkmark} alt="a checkmark" />
                                        {plan.features[2]}
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="bottom ">
                            <button className={`${plan.title === 'Pro' ? 'red-btn' : ''}`}>Get Started</button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Pricing;