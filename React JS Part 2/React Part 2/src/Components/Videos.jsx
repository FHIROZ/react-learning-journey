import React from "react"
function MyChanneelVideos(){
    let videos=["React JS Part 1","Node JS","Java Script","FastAPI"]
    return(
        <>
    <h1>My Channel Component</h1>
        {
            videos.map((video,index) => {
                return <li>{video} : {index}</li>
            })
        }
        </>
    );
}
export default MyChanneelVideos