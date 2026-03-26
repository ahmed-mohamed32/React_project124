import { Link } from "react-router-dom";
import "./header.css";
export function Header(){
    return(
        <header>
            <h1>MyApp</h1>
            <nav>
                <Link to={'/home'}>Home</Link>
                <Link to={'/product'}>Product</Link>
                <Link to={'/contact-us'}>Contact-us</Link>
                <Link to={'/refrence/react'}>Refrence</Link>
            </nav>
        </header>
    )
}