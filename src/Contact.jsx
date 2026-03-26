import { useNavigate } from "react-router-dom"

export function ContactUs(){
    const navigate =useNavigate();
    return(
        <div>
            <h1>Contact Us</h1>
            <button onClick={()=> navigate('/home')}>Home</button>
        </div>
    )
}