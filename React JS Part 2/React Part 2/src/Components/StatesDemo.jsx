import React from "react";
import { useState,useEffect } from 'react'
function StatesDemo({message}){
    // useState Learnt

    const [videoName,setVideoName]=useState("FastAPI");
    const [likes,setLike]=useState(333);

    const [compilement,setCompliment]=useState();

    // useEffect Learnt
    useEffect(()=>{
        console.log("video likes updated!!");
        
    },[likes])

    return(
        <>
        <h1>Video Name : {videoName}</h1>
        <h1>Likes : {likes}</h1>
        <button onClick={()=>{setLike(likes+1)}} >Like Video</button>

        {/* // conditional rendering */}
        {
            likes>=340 &&  <p>yay!!! people are liking this video</p>
        }
        <button onClick={()=>{setLike(likes-1)}} >DisLike Video</button>

        {/* // Two way Binding */}

         <form action="">
            <label htmlFor="video-compliment">Video Compliment</label>
            <input type="text" name="video-compliment" id="" value={compilement}
           
             onChange={(e)=>{
                console.log(e);
                console.log(e.target.value);
                setCompliment(e.target.value);
            }}
             />
            
        </form>

        <ChildComponent message={message}/>
        </>

       
    );
}
//  prop drilling using one comp in another 
function ChildComponent({message}){
    return(
        <>
        
        <h6>Child Component</h6> <br />
        {message}
        </>
    )
}

export default StatesDemo;