import { Link, Outlet, useParams } from "react-router-dom"

function Dashboard() {

    const { name = "Guest" } = useParams();

    return (
        <>
            <h1>Welcome {name}, this is Dashboard</h1>

            <ul>
                <li><Link to="Settings">Settings</Link></li>
                <li><Link to="Profile">Profile</Link></li>
            </ul>

            <Outlet />
        </>
    )
}

export default Dashboard