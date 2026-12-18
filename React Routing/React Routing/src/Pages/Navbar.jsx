import { Link } from "react-router-dom"

function Navbar() {
    return (
        <ul>
            <li><Link to="/home">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/Dashboard">Dashboard</Link></li>
            <li><Link to="/home">User</Link></li>
        </ul>
    )
}

export default Navbar