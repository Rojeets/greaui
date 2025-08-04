import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import '../css/home.css'; // Assuming you have a CSS file for styling
import { FaBars } from "react-icons/fa";

export default function Navbar() {
    const [current_page, setCurrentPage] = useState('home');
    const [responsive, setResponsive] = useState(0);
    const handleClick = (page) => {
        setCurrentPage(page);
        setResponsive(0); // Close the menu on click
    };

    useEffect(() => {
        if (window.innerWidth <= 768) {
            document.getElementsByClassName("list")[0].style.display = responsive ? "flex" : "none";
        }
    }, [responsive]);
    


    return (
        <nav>
            <div >
                <Link to="/" className='logo'>GREA</Link>
            </div>
            <ul className="list">
                <li><Link to="/" className={current_page === 'home' ? 'active' : ''} onClick={() => handleClick('home')}>Home</Link></li>
                <li><Link to="/property" className={current_page === 'property' ? 'active' : ''} onClick={() => handleClick('property')}>Property</Link></li>
                <li><Link to="/agent" className={current_page === 'agent' ? 'active' : ''} onClick={() => handleClick('agent')}>Agents</Link></li>
                <li><Link to="/about" className={current_page === 'about' ? 'active' : ''} onClick={() => handleClick('about')}>About</Link></li>
                <li><Link to="/contact" className={current_page === 'contact' ? 'active' : ''} onClick={() => handleClick('contact')}>Contact</Link></li>
                <li><Link to="/reference" className={current_page === 'reference' ? 'active' : ''} onClick={() => handleClick('reference')}>Reference</Link></li>
            </ul>
            <div className="menu bg-slate-900 text-slate-200 p-2 rounded-md cursor-pointer" onClick={() => setResponsive(!responsive)}>
                <button className="text-2xl" onClick={() => setResponsive(!responsive)}><FaBars /></button>
            </div>
        </nav>
    );
}
