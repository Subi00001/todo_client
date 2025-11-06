import React ,{useState}from 'react'
import Desert from './assets/Desert.jpg'
import Desert1 from './assets/Desert1.webp'
import './css/Home.css'
const Home = () => {
  const[pic,setpic]= useState(Desert)
  function changepic(){
       setpic(Desert1)
  }
  function back(){
    setpic(Desert)
  }
  return (
    <div className='Home'>
    <h1>
         Welcome to Desert shop
    </h1>
    <div>
      <img src={pic} alt="" onMouseEnter={changepic} 
      onMouseLeave={back}/>   
       </div>
    </div>
  )
}

export default Home