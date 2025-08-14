import { useState } from "react"

const benefits = [
    {
        title: 'Highly Qualified Trainers',
        description: ' Meet the powerhouse behind every transformation — our elite team of certified trainers is here to push limits, fire up your motivation, and deliver real results.',
        on: true,
        id: 1
    },
     {
        title: 'Inclusive and supportive community',
        description: ' Meet the powerhouse behind every transformation — our elite team of certified trainers is here to push limits, fire up your motivation, and deliver real results. From strength training to endurance and recovery, they’ve got the skills, energy, and passion to keep you moving forward every single day.',
        on: false,
        id: 2
    },
     {
        title: 'Advanced Fitness Equipment',
        description: ' Meet the powerhouse behind every transformation — our elite team of certified trainers is here to push limits, fire up your motivation, and deliver real results. From strength training to endurance and recovery, they’ve got the skills, energy, and passion to keep you moving forward every single day.',
        on: false,
        id: 3
    }
]

function BenefitsBoxes(){
    const [hover, setHover] = useState(benefits)
    function toggle(num){
        setHover(prevState => {
            const newArray = []
            for(let i = 0; i< prevState.length; i++){
                const spot = prevState[i];
                if(spot.id === num){
                    const updated = {
                        ...spot,
                        on: !spot.on
                    }
                    newArray.push(updated)
                }else{
                    newArray.push(spot)
                }
            }
            return newArray
        })
    }
    return(
        <div className="benefits-text-box">
            {hover.map(item => {
                return(
                    <div key={item.id} onClick={() => toggle(item.id)} className="benefits-item-box">
                        <h1>{item.title}</h1>
                        {item.on && <p>{item.description}</p>}
                    </div>
                )
            })}
        </div>
    )
}
export default BenefitsBoxes;