import "./css/style.css"
import logo from "./ima/5962463.png"
import pics from './ima/pics.jpg'
import { useState } from "react";
import log from "./ima/hero icon.png"
import pic from "./ima/girl.jpg"
import magira from "./ima//magira.jpg"
import house from "./ima/house.jpg"
import CR7 from "./ima/CR.7.jpg"
function App() {
  const [username, setUsername] = useState()
  const [email, setEmail] = useState()
  const [password, setPassword] = useState()

  function handleSubmit(e) {
    e.preventDefault()
    console.log('heeeLLLLL', email)
  }
  return (

    <div>
      <div className=" hidden grid grid-cols-1 md:grid-cols-2   bg-red-500 ">

        <div className=" md:flex ">
          <img src={CR7} className=" w-screen h-screen"></img>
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

          <form>
            <div className="grid justify-center ">
              <label className="text-white">Username</label>
              <input placeholder="" type="Username" id="Username" className="grid w-80  h-7 bg-black border text-white justify-start" required /><br></br>
              <label className="text-white ">Password</label>
              <input placeholder="" type="password" id="password" className="grid w-80 rounded-sm h-7 bg-black border text-white" required />
            </div><br></br>
            <div className="grid justify-center ">
              <button type="Login" name="Login" id="Login" className="grid w-80 h-7 rounded-sm hover:text-lime-700  bg-lime-400" >Login</button>
            </div>
          </form>
          <div className="grid justify-center">
            <button className="text-white"> Not a member yet? Sign up</button >
            <button className="text-white text-center">Forgot Password</button>
          </div>

        </div>



      </div>
      <div className="grid justify-center py-32 bg-sky-900 h-screen ">
        <div className="grid size-96 bg-sky-950 rounded-lg shadow-2xl">
          <p className="grid justify-center text-3xl font-bold text-white py-5">Login</p>
          <form>
            <div className="grid justify-center">

              <div className="grid grid-flow-col bg-sky-950 border  rounded-full w-80 px-3  my-3  py-1 justify-between ">
                <input className="text-white placeholder:text-white  bg-sky-950 outline-none   " type="Username" id="Username" placeholder="Username" /><br></br>
                <svg class="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path fill-rule="evenodd" d="M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm-2 9a4 4 0 0 0-4 4v1a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-1a4 4 0 0 0-4-4h-4Z" clip-rule="evenodd" />
                </svg>

              </div>
              <div className="grid grid-flow-col  bg-sky-950  border rounded-full w-80 px-3  my-3 py-1 justify-between ">
                <input className="grid  text-white placeholder:text-white bg-sky-950 outline-none" type="Password" id="Password" placeholder="Password" /><br></br>
                <svg class="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path fill-rule="evenodd" d="M8 10V7a4 4 0 1 1 8 0v3h1a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h1Zm2-3a2 2 0 1 1 4 0v3h-4V7Zm2 6a1 1 0 0 1 1 1v3a1 1 0 1 1-2 0v-3a1 1 0 0 1 1-1Z" clip-rule="evenodd" />
                </svg>
              </div>
            </div>
            <div className="grid space-x-28 px-3" style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', marginTop: '10px' }}>
              <label className=" text-white" >
                <input type="checkbox" />
                Remember me
              </label>
              <a href="" className="text-white">Forgot password?</a>
            </div>
            <div className="grid justify-center ">
              <button className=" bg-white rounded-full font-semibold w-60 size-8" type="Login" name="Login" id="Login">Login</button> </div>
            <div className="flex justify-center my-3">
              <label className="text-white">Don't have an account?</label>
              <a href="" className="text-white font-bold">Register</a></div>
          </form>

        </div>
      </div>
    </div>
  );
}

export default App;
