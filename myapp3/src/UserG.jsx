import React from 'react'

const UserG = (props) => {
    
    let isLoggedin = false;

    const [status, setStatus] = useState(isLoggedin);

    const Login = ()=>{
      setStatus(true);
      return <h2>Welcome {props.user}</h2>
    }

    const Logout= ()=>{
      setStatus(false);
      return <h2>Dear {props.user} please Login first!</h2>
    }

  return (
    <div>
      <button onClick={Login}>Login</button>
      <button onClick={Logout}>Logout</button>
    </div>
  )
}

export default UserG
