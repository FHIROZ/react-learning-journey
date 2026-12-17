import React from "react"

function MemberCard(props){
    const {name,role,exp}=props;
    return(
        <>
        <h5>Name :{name}</h5>
        <h5>Role :{role}</h5>
        <h5>Experience :{exp}</h5>
        </>
    )
}
export default MemberCard;