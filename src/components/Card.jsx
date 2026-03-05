import React from 'react'
// import {FontAweosmeIcon} from "@fortawesome/react-fontawesome"
 export const Card = (props) => {
   
    
  return (
    <div className='Card'>
<div className='upper'>
    <img  className="mainp"src={props.images} alt="noimage"></img>
    <img className='profile' src="https://img.freepik.com/free-vector/woman-with-long-brown-hair-pink-shirt_90220-2940.jpg?semt=ais_rp_progressive&w=740&q=80"></img>
</div>
<div className='upper2'>
    <p className='name'>{props.user}</p>
    <p className='about'>{props.section}</p>
</div>
<div className='middle'>
    <div className='mid1'>
        <p className='likeno'>{props.like}</p>
        <p className='like'>Likes</p>
    </div>
    <div className='mid2'>
        <p className='postno'>{props.post}</p>
        <p className='post'>Posts</p>
    </div>
    <div className='mid3'>
        <p className='viewsno'>{props.view}</p>
        <p className='views'>Views</p>
    </div>
</div>
<div className='bottom'>
    
</div>
    </div>
  )
}

export default Card