import React, { useState } from "react"
import CR7 from "./ima/CR.7.jpg"

const Landing =()=>{
  const[Username, setUsername]= useState()
  const[Password, setPassword]=useState()
function  Landing (){


}
    return(
          <div className="   grid grid-cols-1 md:grid-cols-2   bg-red-500 ">

        <div className=" md:flex ">
          <img src={CR7} className=" w-screen h-screen" alt="cr-7"></img>
        </div>

        <div className="gird h-screen bg-black ">
          <div className="grid py-20  ">
            <h1 className="grid justify-center">
              <strong className="text-lime-300"> FIELD OF DREAMS</strong>
            </h1>
            <h3 className="grid justify-center ">
              <em className="text-gray-50">JOIN US HERE IF YOU HAVE INTREST IN FOOTBALL</em>
            </h3>
          </div>

          <form onSubmit={ Landing}>
            <div className="grid justify-center ">
              <label className="text-white">Username</label>
              <input onChange={(e)=>setUsername(e.target.value)} value={Username}  placeholder="" type="Username" id="Username" className="grid w-80  h-7 bg-black border text-white justify-start" required /><br></br>
              <label className="text-white ">Password</label>
              <input onChange={(e)=>setPassword(e.target.value)} value={Password} placeholder="" type="password" id="password" className="grid w-80 rounded-sm h-7 bg-black border text-white" required />
            </div><br></br>
            <div className="grid justify-center ">
              <button type="Login" name="Login" id="Login" className="grid w-80 h-7 rounded-sm hover:text-lime-700  bg-lime-400" >Login</button>
            </div>
          </form>
          <div className="grid justify-center">
        
            
            <a className="text-white" href="Login">Already have an account? Login</a>
          </div>

        </div>



      </div>
    )
}

export default Landing