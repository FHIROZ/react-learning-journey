import { useParams, Link } from "react-router-dom"

function UserPage() {

    const { name } = useParams();

    return (
        <>
            <h1>Hi {name}, good to see you.</h1>

            <Link to={`/Dashboard/${name}`}>Dashboard</Link>
        </>
    )
}

export default UserPage