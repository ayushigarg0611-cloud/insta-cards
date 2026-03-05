import React from 'react'

export const User = (props) => {
    console.log(props);
  return (
    <div>
        <h2>hello</h2>
        <h1>{props.name}</h1>
    </div>
  )
}

export default User