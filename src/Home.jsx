import { useNavigate } from "react-router-dom"
import style from './component.module.css';
export function Home(){
    const navigate = useNavigate();
    function redirectProduct(){
        navigate('/product')
    }
    function redirectRefrence(){
        navigate('/refrence/react')
    }
    return(
        <div className={style.mydiv}>
            <h1>Home Page</h1>
            <button className={style.Btn} onClick={redirectProduct}>Product</button>
            <button onClick={redirectRefrence}>refrence</button>
            <button onClick={()=> navigate('/contact-us')}>contactus</button>
        </div>
    )
}