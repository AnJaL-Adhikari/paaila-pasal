
import { FiHeart } from "react-icons/fi";
import "./Nav.css";
import {
    AiOutlineShoppingCart,
    AiOutlineUserAdd
} from "react-icons/ai";
import { FaShoePrints } from "react-icons/fa";

function Nav({ query, handleInputChange }) {
    return (
        <nav>
            {/* Brand Logo */}
            <div className="brand">
                <h2>
                    <FaShoePrints /> PAAILA PASAL
                </h2>
                <span>STEP INTO YOUR STYLE.</span>
            </div>

            {/* Search */}
            <div className="nav-container">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search shoes..."
                    value={query}
                    onChange={handleInputChange}
                />
            </div>

            {/* Profile Icons */}
            <div className="profile-container">
                <a href="#"><FiHeart className="nav-icons" /></a>
                <a href="#"><AiOutlineShoppingCart className="nav-icons" /></a>
                <a href="#"><AiOutlineUserAdd className="nav-icons" /></a>
            </div>
        </nav>
    );
}

export default Nav;
