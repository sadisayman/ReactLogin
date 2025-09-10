import React from "react"

// import "./style.css"
// import CR7 from "./ima/CR.7.jpg"

// import "./style.css"
// import logo from "./ima/5962463.png"
// import pics from './ima/pics.jpg'
import { lazy } from "react";
// import log from "./ima/hero icon.png"
// import pic from "./ima/girl.jpg"
// import magira from "./ima//magira.jpg"
// import house from "./ima/house.jpg"
import { BrowserRouter as Router, Switch, Route , } from 'react-router-dom'


const Login = lazy(() => import('./Login'))
const Landing = lazy(() => import('./Landing'))
const ForgetPassword = lazy(() => import('./ForgetPassword'))

function App() {
  
  return (


    <Router>
      <Switch>
        {/* <Route  path='/' component={Login} /> */}
       
        <Route exact path='/ login' component={Login} />
         <Route path='/landing' component={Landing} />
        <Route  path='/forgetpassword' component={ForgetPassword} />
         <Route  path='/' component={Login} />
      </Switch>
    </Router>



  );
}

export default App;
