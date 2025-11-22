import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import "./Header.css";

export function Header({cartCount}){
    return(
        <header className="header">
            <h1 className="logo">FakeStore</h1>
            <nav className="nav">
                <Link to="/" className="nav-link">Home</Link>
                <Link to="/contact-us" className="nav-link">Contact-us</Link>
                <div className="cart-icon-wrapper">
                    <FontAwesomeIcon icon={faShoppingCart} className="cart-icon" />
                    <span className="cart-badge">{cartCount}</span>
                </div>
            </nav>
        </header>
    )
}