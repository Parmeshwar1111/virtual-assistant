import React, { useContext } from "react";
import "./App.css";
import va from "./assets/ai.png";
import { CiMicrophoneOn } from "react-icons/ci";
import { DataContext } from "./context/UserContext";
import Speakimg from "./assets/speak.gif";
import aigi from "./assets/aivoice.gif";

function App() {
let {Recognition ,speaking, setSpeaking, prompt,response,setPrompt,setResponse } = useContext(DataContext)

  return <div className="main">
    <img src={va} alt="" id="shifra" />
    <span>I'm  supra , your Advanced Virtual Assistant</span>
    {!speaking? <button onClick={()=>{
      setPrompt("listening...")
      setSpeaking(true)
      setResponse(false)
      
      Recognition.start()
      }}>
         Click here<CiMicrophoneOn /></button>
         : <div className="response">
          {!response? <img src={Speakimg} alt="" id="speak"/>:
          <img src={aigi} alt="" id="aigif"/>}
        <p>{prompt}</p>
         </div>
         }

  </div>
    
    }
export default App