import React, { useEffect, useState, useRef } from 'react'

const App = () => {
  const [value, setValue] = useState(0);
  const count = useRef(0);

  useEffect(()=>{
    count.current = count.current +1;
  });

  return (
    <div>
      <button onClick={()=>setValue(value+1)}>+1</button>
      <h1>Value: {value}</h1>
      <button onClick={()=>setValue(value-1)}>-1</button>
      <p>Render Count: {count.current}</p>
    </div>
  )
}

export default App
