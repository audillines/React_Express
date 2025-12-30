import { useState } from 'react'
import './App.css'
import Login from './components/forms/login/login'


export default function App(){

  const [islogin, setLogin] = useState(false);


  return(
    <div id='contenedor' className="">
      {!islogin ? (<Login loginstate={islogin} setLoginState={setLogin} ></Login>) : (null) }
  
    </div>
  )
}