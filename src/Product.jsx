import { useNavigate } from "react-router-dom"

export function Product(){
    const navigate = useNavigate();
    return(
        <div>
            <h1>Product Page</h1>
            <button onClick={() => navigate('/home')}>Home</button>
        </div>
    )
}