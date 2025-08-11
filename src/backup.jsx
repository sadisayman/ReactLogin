import "./css/style.css"
import logo from "./ima/5962463.png"
import pics from './ima/pics.jpg'
import { useState } from "react";
import log from "./ima/hero icon.png"
import pic from "./ima/girl.jpg"
import magira from "./ima//magira.jpg"
import house from "./ima/house.jpg"
import CR7 from "./ima/CR7.jpg"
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
      <div className="gird bg-black h-screen ">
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
            <input placeholder="" className="grid w-80  h-7 bg-black border text-white justify-start" required /><br></br>
            <label className="text-white ">Password</label>
            <input placeholder="" className="grid w-80 rounded-sm h-7 bg-black border" required />
          </div><br></br>
          <div className="grid justify-center ">
            <button type="Login" name="Login" id="Login" className="grid w-80 h-7 rounded-sm hover:text-lime-700  bg-lime-400" >Login</button>
          </div>
        </form>
        <div className="grid justify-center">
          <button className="text-white">Not a member yet? Sign up</button >
          <button className="text-white text-center">Forgot Password</button>
        </div>
        <div className="flex h-full">
          <img src={CR7} className="size-48"></img>
        </div>
      </div>

      <div className=" hidden  bg-gray-100  grid  px-80 py-80 text-center ">
        <div className=" bg-white grid  grid-flow-col justify-center items-center w-96 h-28 rounded-xl shadow-xl gap-5" >

          <div className="hidden  grid  justify-center">
            <img className="h-12" src={logo} alt=""></img>
          </div>

          <div className="text-left">
            <h1 className="text-2xl  capitalize font-semibold" >chitchat </h1>
            <p className="text-gray-700 ">you have a new message!</p>
          </div>

        </div>


        <div className="  grid   w-96 bg-white rounded-xl shadow-xl  my-16  grid-flow-col  gap-6">
          <div className=" grid  justify-center py-5 ">
            <img src={pics} alt='pics' className="h-24 w-24 rounded-full" />
          </div>
          <div className=" text-left grid   py-5">
            <div>
              <p className="text-xl font-bold">Erin Linford</p>
              <p className="font-semibold text-gray-700">Product Engineer</p>
              <button className=" rounded-full shadow-xl border border-gray-200 text-purple-900 hover:text-purple-300 px-4 py-1 mt-5">Message</button>
            </div>
          </div>

        </div>

        <div className="bg-white rounded-xl shadow-xl p-6 w-96">


          <form className="">
            <div className=" grid grid-flow-row gap-5">

              {/* USERNAME DIV */}
              <div className="   grid grid-flow-row  ">
                <label className="text-gray-600 font-semibold text-left">Username</label>
                <input value={username} onChange={() => setUsername()}
                  className="outline-none border border-gray-600 py-1.5 px-2 rounded-md focus:text-pink-700 focus:border-pink-700" type="text" name="username" placeholder="tbone" />
              </div>
              {/* END OF USERNAME DIV */}


              {/* EMAIL DIV */}
              <div className="  grid grid-flow-row  ">
                <label className="text-gray-600 font-semibold text-left">Email address</label>
                <input value={email} onChange={() => setEmail()}
                  className="outline-none border border-gray-600 py-1.5 px-2 rounded-md focus:text-pink-700 focus:border-pink-700" type="email" name="email" placeholder="enter email" />
              </div>
              {/* END OF EMAIL DIV */}

              {/* PASSWORD DIV */}
              <div className=" hidden grid grid-flow-row  ">
                <label className="text-gray-600 font-semibold text-left">Password</label>
                <input value={password} onChange={() => setPassword()}
                  className=" outline-none border border-gray-600 py-1.5 px-2 rounded-md focus:text-pink-700 focus:border-pink-700" type="password" name="password" placeholder="enter password" />
              </div>
              {/* END OF PASSWORD DIV */}

              {/* SUBMIT DIV */}
              <div className="  grid grid-flow-row justify-end  ">
                <button onSubmit={(e) => { handleSubmit(e) }} className=" bg-blue-500 outline-none shadow-xl rounded-md py-1.5 px-2 w-32  text-white cursor-pointer hover:bg-blue-600" type="submit" name="submit">Save changes </button>
              </div>
              {/* END OF SUBMIT DIV */}
            </div>

          </form>

        </div>


      </div>
      <div className=" hidden  grid  justify-center py-64 text-xl m-4 rounded-xl shadow-xl">
        <div className="flex flex-row ">
          <img className=" h-32 w-12" src={log} alt=""></img>
          <div className=" text-center bg-sky-800 text-indigo-950 h-32 w-28 py-5 font-bold">
            <div className="grid gap-3  ">
              <p className="size-1">T</p>
              <p className="size-1">O</p>
            </div>
            <p>GLUED</p>
            <p>MUSIC</p>
          </div>
        </div>
      </div>
      <div className="hidden  grid   grid-flow-row justify-center py-64 bg-slate-600  text-center">
        <div className="bg-white w-96 rounded-xl   grid px-8  h-32 ">
          <div className="flex flex-row gap-6">
            <img src={pic} alt="" className="size-24 my-5  rounded-full "></img>
            <table className="my-6 grid gap-y-2">
              <p className="font-semibold text-xl grid gap-0 justify-start">Erin Linford</p>
              <p className="text-gray-400  font-semibold grid justify-start">Product Engineer</p>
              <div className=" grid justify-center rounded-xl shadow-xl border bg-white hover:bg-purple-600 text-purple-600 ">
                <button className="hover:text-white  rounded-full ">Message</button>
              </div>
            </table>
          </div>
        </div>
      </div>
      <div className=" hidden  grid  justify-center py-60 bg-slate-500">
        <ul role="list" className=" divide-y divide-slate-200 bg-white h-72 w-96 py-5 px-3">
          <li className="flex flex-row gap-4 ">
            <img src={log} alt="" className="size-12 rounded-full my-2" />
            <div className="py-2">
              <p className="font-medium">Kristen Ramos</p>
              <p className="text-gray-500 ">kristen.ramos@example.com</p>
            </div>
          </li>
          <li className="flex flex-row gap-4 ">
            <img src={magira} alt="" className="size-12 rounded-full my-2" />
            <div className="py-2">
              <p className="font-medium">Floyd Miles</p>
              <p className="text-gray-500 ">floyd.miles@example.com</p>
            </div>
          </li>
          <li className="flex flex-row gap-4 ">
            <img src={pics} alt="" className="size-12 rounded-full my-2" />
            <div className="py-2">
              <p className="font-medium">Courtney Henry</p>
              <p className="text-gray-500 ">courtney.henry@example.com</p>
            </div>
          </li>
          <li className="flex flex-row gap-4 ">
            <img src={pic} alt="" className="size-12 rounded-full my-2" />
            <div div className="py-2">
              <p className="font-medium">Ted Fox</p>
              <p className="text-gray-500 ">ted.fox@example.com</p>
            </div>
          </li>
        </ul>
      </div>
      <div className=" h-60">
        <div className=" hidden  flex flex-row ">

          <div className="bg-blue-950 text-white   space-y-5 py-32 w-64   ">
            <p className="font-medium text-2xl mx-5">Manage activities of your school at your convinience.</p>
            <p className="text-gray-400 mx-5">Kindly follow the steps to your right to onboard yourslef onto the school management platform</p>
            <p className="text-gray-500 py-56">Copyright © 2024 edusaf All right reserved</p>
          </div>
          <div className="grid-flow-col bg-slate-100  py-40 px-96">
            <form className="bg-white py-10 grid justify-start px-10 rounded-md w-96 h-96">
              <p className=" font-medium">Sing in</p>
              <div className="py-3">
                <p>Email Address</p>
                <input className=" border-gray-400 bg-gray-100 h-8  w-80 rounded-sm " placeholder="Email Address" required />
              </div>
              <div>
                <p>password</p>
                <input className=" border-gray-500 bg-blue-100 h-8 w-80 grid gap-y-96 rounded-sm" id="password" type="password" required />
              </div>
              <div>
                <button className="bg-blue-950 my-5 rounded-md shadow-xl text-white px-2 py-1.5 h- w-80 " >Sing in with your email</button>
                {/* <img src={logo} alt="" className="size-6"/> */}
                <p className="grid  justify-end text-blue-600 underline cursor-pointer ">Forget Password</p>
                <p className=" grid justify-center border-separate">Or</p>
                <button className=" text-slate-400 rounded-md border w-80 grid grid-flow-col justify-center items-center just size-10 text-center">
                  <svg class="w-6 h-6 text-blue-800 dark:text-blue-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 15v2a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-2m-8 1V4m0 12-4-4m4 4 4-4" />
                  </svg>
                  Sing in with Google</button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div className=" hidden grid justify-center bg-slate-400 h-screen py-40">
        <div className="bg-white h-96 w-96 py-7 px-7">
          <img src={house} alt="" className="  h-60 w-80 rounded-md" />
          <p className="text-gray-600 font-medium font-serif">PRIVATE VILLA</p>
          <a href="..." className="hover:underline font-semibold">Relaxing All-Inclusive Resort in  <br></br>Cancun</a>
          <p className="text-gray-400 font-medium">$299 USD per night</p>
        </div>
      </div>
      <div className=" hidden  grid grid-flow-row justify-center h-screen py-60 bg-cyan-700">
        <div className="bg-white w-96 p-9 ">
          <div className="flex flex-row hover:bg-slate-300 cursor-pointer">
            <img src={pics} alt="" className="size-16 rounded-full" />
            <table className="mx-4 my-2 ">
              <h3 >Blake Alexander</h3>
              <p className="text-gray-500">Account Coordinator</p>
            </table>
          </div>
        </div>
      </div>
      <div className=" hidden grid  grid-flow-col justify-center h-screen py-96  bg-slate-500  ">
        <div className=" grid bg-white justify-center h-24 w-96 py-5 rounded-xl">
          <div className="flex flex-row">
            <img src={logo} alt="" className="size-10" />
            <table className="">
              <p className=" font-semibold">ChitChat</p>
              <p className="text-gray-500">You have a new message!</p>
            </table>
          </div>
        </div>
      </div>
      <div>
      </div>
    </div>
  );
}

export default App;
