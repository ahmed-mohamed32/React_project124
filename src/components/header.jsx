import { Link } from "react-router-dom"
import "./header.css"
import { FaHome, FaUser, FaUsers } from "react-icons/fa"
export function Header({searchTerm ,setSearchTerm}){
    return(
        <header>
            <h2>AppStore</h2>
            <div>
                <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search Products..." />
            </div>
            <nav>
                <Link to={'/'}> <FaHome className="icons" /> Home</Link>
                <Link to={'/contact-us'}> <FaUsers className="icons" /> Contact-us</Link>
                <Link to={'/'}> <FaUser className="icons" /> User</Link>
            </nav>
        </header>
    )
}