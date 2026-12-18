import { useParams } from "react-router-dom"

function Profile() {

    const { name = "Guest" } = useParams();

    return (
        <>
            <h1>{name}, welcome to your Profile</h1>
        </>
    )
}

export default Profile