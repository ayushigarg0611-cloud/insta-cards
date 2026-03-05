import React from 'react'
import Card from './components/Card'
import User from './components/user';

export const App = () => {
  const users = [
  {
    name: "Amni",
    about: "Aman is a web developer who enjoys building modern web applications.",
    likes: 120,
    image:"https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQMYtIACuhQHdS2eVlQb3oqryhQcDRwvuXrMGNJuG27dr1ny1DZ",
    posts: 15,
    views: 2000
  },
  {
    name: "Reet",
    about: "Riya loves designing user interfaces and creating beautiful websites.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgAXZlUZzWVQpXIb9v1R11h9KXHaNwWIJZmQ&s",
    likes: 98,
    posts: 10,
    views: 1500
  },
  {
    name: "Karni",
    about: "Karan is passionate about coding and solving complex problems.",
    image:"https://img.freepik.com/free-photo/woman-beach-with-her-baby-enjoying-sunset_52683-144131.jpg?size=626&ext=jpg",
    likes: 140,
    posts: 20,
    views: 2300
  },
  {
    name: "Sni",
    about: "Sneha writes blogs about technology and programming.",
    image:"https://static.vecteezy.com/vite/assets/photo-masthead-375-BoK_p8LG.webp",
    likes: 110,
    posts: 12,
    views: 1800
  },
  {
    name: "Rahi",
    about: "Rahi enjoys learning new frameworks and improving his coding skills.",
    image:"https://images.pexels.com/photos/31407303/pexels-photo-31407303/free-photo-of-aerial-view-of-foggy-winter-mountain-at-sunrise.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500",
    likes: 90,
    posts: 8,
    views: 1200
  },
  {
    name: "Prin",
    about: "Prin is a frontend developer focusing on React applications.",
    image:"https://theovenchef.com/wp-content/uploads/2023/08/WhatsApp-Image-2023-11-01-at-5.39.28-PM-1-scaled-e1698841246352.jpeg",
    likes: 160,
    posts: 18,
    views: 2500
  },
  {
    name: "Arji",
    about: "Arji likes building backend systems and APIs.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTx3SRpQ8G8mKf3SUHnnn5mzgz7jx2WnePnA&s",
    likes: 130,
    posts: 16,
    views: 2100
  },
  {
    name: "Meer",
    about: "Meer enjoys writing about web development and design trends.",
    image:"https://play-lh.googleusercontent.com/nJaTv85WGzfAAH8sggzYfpasQP_-LUKOo6VhVOjeyRo79qnQXE4benCKK_2QbmzszbM",
    likes: 85,
    posts: 7,
    views: 1100
  },
  {
    name: "yusi",
    about: "Dev is interested in full stack development and cloud computing.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRt1H7O9RhJdfHXORUseMYKAll-wcBc4MglVw&s",
    likes: 150,
    posts: 19,
    views: 2400
  },
  {
    name: "Neha",
    about: "Neha shares tutorials and coding tips for beginners.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTieYg61YI-GYgERFiIxW1Gmr7WhKr8itkS-A&s",
    likes: 105,
    posts: 11,
    views: 1700
  }
];

  return (
    <div className='parent'>
      
{
users.map(function(elem,idx){
  
  return <div>
    <Card user={elem.name} section={elem.about} like={elem.likes} post={elem.posts} images={elem.image}
  view={elem.views}/>
    </div>
})}
    </div>
    
  )
}
export default App