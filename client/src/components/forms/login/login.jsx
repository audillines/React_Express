import { useState } from "react";



export default function Login(props){

    const {loginstate,setLoginState} = props;

    const [usuario, setUsuario] = useState({
        user:"",
        password:""
    })

    const onhandlechange = (e)=>{
        const {name,value} = e.target;
        console.log(`${name}---->${value}`)
        setUsuario({...usuario,[name]:value})
    }

    const onLogged = ()=>{
        console.log(usuario);
        if(usuario.user=="audillines"){
            setLoginState(true);
        }

        setUsuario({user:"",password:""});    
    }


return(
    <div>
        <input type="text"
        name="user"
        placeholder="User"
        onChange={onhandlechange}
        value={usuario.user}
        />

        <input type="password"
        name="password"
        placeholder="Password"
        onChange={onhandlechange}
        value={usuario.password}
        />

        <button onClick={onLogged}>Logged</button>
    </div>
)


}