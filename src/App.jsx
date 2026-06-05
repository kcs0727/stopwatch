
import { useRef, useState } from 'react'
import './App.css'


function App() {
  const [time,settime]=useState(0);
  let intervalref=useRef();
  
  function handlestart(){
    if(intervalref.current) return //already runnning

    let starttime= new Date().getTime()-time;
    intervalref.current= setInterval(() => {
      settime(new Date().getTime()-starttime);
    }, 10);
  }

  function handlestop(){
    clearInterval(intervalref.current);
    intervalref.current=null;
  }

  function handlereset(){
    clearInterval(intervalref.current);
    intervalref.current=0
    settime(0);
  }

  function formattime(){
    let ms= Math.floor((time%1000)/10).toString().padStart(2,"0");
    let s= Math.floor((time/1000)%60).toString().padStart(2,"0");
    let min= Math.floor((time/(1000*60))%60).toString().padStart(2,"0");
    let hr= Math.floor(time/(1000*60*60)).toString().padStart(2,"0");
    return(`${hr}:${min}:${s}:${ms}`);
  }

  return (
    <div className='stopwatch'>
      <p>{formattime()}</p>
      <div>
        <button onClick={handlestart}>start</button>
        <button onClick={handlestop}>pause</button>
        <button onClick={handlereset}>reset</button>
      </div>
    </div>
  )
}

export default App
