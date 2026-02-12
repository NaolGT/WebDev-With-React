import React, { useEffect, useRef } from 'react'
import './App.css'
import { useState } from 'react'

const App = () => {

    // const mul = document.getElementById('mul');
    // const Cmul = document.querySelector('.interval');
    // let int = Number(mul.value);

    let [count, setCount] = useState(0);
    let [count2, setCount2] = useState(0);
    let count3 = useRef(0);

    const inc = ()=>{
      setCount(count+1);
    }

    const dec = ()=>{
      count-1 >= 0? setCount(count-1) : console.log('h');
    }

    const res = ()=>{
      setCount(0);
    }

    // useEffect(()=>{
    //   setCount2(count2+1);
    // },[count]);

    useEffect(()=>{
      count3.current = count3.current+1;
    });

    // if(count!=0){
    //   Cmul.classList.add("off");
    // }else{
    //   Cmul.classList.remove("off");
    // }

  return (
    <div className='div'>
      <h1>Count : {count}</h1>
      <div className='interval'>
          <h3>Select Interval</h3>
        <select name="multiplier" id="mul">
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
        </select>
        </div>
      <div className='buttons'>
      <button onClick={inc}>Increase</button>
      <button onClick={dec}>Decrease</button>
      <button onClick={res}>Reset</button>
      </div>

      <p>You Have Changed the Number <br />{count3.current} times!</p>
    </div>
  )
}

export default App
