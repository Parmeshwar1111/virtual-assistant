// import React, { createContext } from "react";
// // eslint-disable-next-line react-refresh/only-export-components
// export const DataContext = createContext();
// import run from "../gemini";
// import { useState } from "react";

// function UserContext({children}) {
// let [speaking, setSpeaking] = useState(false);
// let [prompt, setPrompt] = useState("listening...");
// let [response, setResponse] = useState(false);
//   function speak(text) {
//     let text_speak = new SpeechSynthesisUtterance(text);
//     text_speak.volume = 1;
//     text_speak.rate = 1;
//     text_speak.pitch = 1;
//     text_speak.lang = "en-GB";
//     window.speechSynthesis.speak(text_speak);
//   }
    
//     async function aiResponse(prompt){
//       let text = await run(prompt);
//     let newText = text.split("**")&& text.split("*")&& text.replace("google","parmeshwar wakde") && text.replace("Google","Parmeshwar Wakde")
//       setPrompt(newText)
//       //setPrompt(text)
//       speak(newText);
//       setResponse(true)
//       setTimeout(() => {
//         setSpeaking(false)
//       }, 5000);
      
//     }
    
//   let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
//   let Recognition = new SpeechRecognition();
//   Recognition.onresult=(e)=>{
//     let currentIndex= e.resultIndex;
//     Recognition.continuous = true;
//     let transcript = e.results[currentIndex][0].transcript
//     setPrompt(transcript)
//     //console.log(e);
//     //aiResponse(transcript)
//     takeCommand(transcript.toLowerCase())

//   }
//    function takeCommand(message){
//     if (message.includes("open youtube")) {
//       speak("Opening YouTube.");
//       setResponse(true)
//       window.open("https://www.youtube.com");
//       setPrompt("Opening YouTube...","_blank");
//       setTimeout(() => {
//         setSpeaking(false)
//       }, 5000);
      
//    }else if (message.includes("open google")) {
//       speak("Opening Google.");
//       setResponse(true)
//       window.open("https://www.google.com");
//       setPrompt("Opening Google...","_blank");
//       setTimeout(() => {
//         setSpeaking(false)
//       }, 5000);
//     }else if (message.includes("open whatsapp")) {
//       speak("Opening WhatsApp.");
//       setResponse(true)
//       window.open("https://web.whatsapp.com");
//       setPrompt("Opening WhatsApp...","_blank");
//       setTimeout(() => {
//         setSpeaking(false)
//       }, 5000);
//     } else if (message.includes("open email")) {
//       speak("Opening Email.");
//       setResponse(true)
//       window.open("https://mail.google.com");
//       setPrompt("Opening Email...","_blank");
//       setTimeout(() => {
//         setSpeaking(false)
//       }, 5000);
//     }
//     else if (message.includes("date")) {
//       let date = new Date();
//       speak(date);
//       setResponse(true)
//       setPrompt(date);
//       setTimeout(() => {
//         setSpeaking(false)
//       }, 5000);
//     }
//     else if (message.includes("time")) {
//       let time = new Date().toLocaleTimeString();
//       speak(time);
//       setResponse(true)
//       setPrompt(time);
//       setTimeout(() => {
//         setSpeaking(false)
//       }, 5000);
//     }
//     else if (message.includes("day")) {
//       let day = new Date().toLocaleDateString();
//       speak(day);
//       setResponse(true)
//       setPrompt(day);
//       setTimeout(() => {
//         setSpeaking(false)
//       }, 5000);
//     }
//     else if (message.includes("month")) {
//       let month = new Date().getMonth();
//       speak(month);
//       setPrompt(month);
//       setTimeout(() => {
//         setSpeaking(false)
//       }, 5000);
//     }
//     else if (message.includes("year")) {
//       let year = new Date().getFullYear();
//       speak(year);
//       setResponse(true)
//       setPrompt(year);
//       setTimeout(() => {
//         setSpeaking(false)
//       }, 5000);
//     }
//     else if (message.includes("who are you")|| message.includes("tell me about yourself")) {
//       speak("I am  supra virtual assistant.");
//       setResponse(true)
//       setPrompt("I am a supra virtual assistant.");
//       setTimeout(() => {
//         setSpeaking(false)
//       }, 5000);
    
//     }
//     else if (message.includes("weather")) {
//       speak("The weather is good today.");
//       setResponse(true)
//       setPrompt("The weather is good today.");
//       setTimeout(() => {
//         setSpeaking(false)
//       }, 5000);
//     }
    
//   else{aiResponse(message)}

//   }
    
    
//   let value = {
//   Recognition,speaking, setSpeaking,prompt, setPrompt,response,setResponse
//   }
//   return (
//     <div>
//       <DataContext.Provider value={value}>
//         {children}

//       </DataContext.Provider>
      
//     </div>
//   );
// }

//   export default UserContext;




import React, { createContext, useState } from "react";
import run from "../gemini";

// eslint-disable-next-line react-refresh/only-export-components
export const DataContext = createContext();

function UserContext({ children }) {
  let [speaking, setSpeaking] = useState(false);
  let [prompt, setPrompt] = useState("Listening...");
  let [response, setResponse] = useState(false);

  // ✅ Supported Indian languages
  const supportedLanguages = {
    hi: "hi-IN",   // Hindi
    mr: "mr-IN",   // Marathi
    kn: "kn-IN",   // Kannada
    ta: "ta-IN",   // Tamil
    en: "en-IN"    // English (fallback)
  };

  // ✅ Detect user’s browser/system language
  let browserLang = (navigator.language || "en-IN").split("-")[0];
  let defaultLang = supportedLanguages[browserLang] || "en-IN";

  let [language, setLanguage] = useState(defaultLang);

  // ✅ Text-to-Speech
  function speak(text) {
    let text_speak = new SpeechSynthesisUtterance(text);
    text_speak.volume = 1;
    text_speak.rate = 1;
    text_speak.pitch = 1;
    text_speak.lang = language; // dynamic language
    window.speechSynthesis.speak(text_speak);
  }

  // ✅ AI Response (forced in local language)
  async function aiResponse(userPrompt) {
    let langCode = language.split("-")[0]; // hi/mr/kn/ta/en

    // Force AI to respond only in selected language
    let text = await run(
      `${userPrompt}. जवाब केवल ${langCode} भाषा में दें। 
       Do not use English, always respond in ${langCode}.`
    );

    let newText = text
      .replace("google", "Parmeshwar Wakde")
      .replace("Google", "Parmeshwar Wakde");

    setPrompt(newText);   // show assistant’s reply
    speak(newText);       // speak reply
    setResponse(true);

    setTimeout(() => setSpeaking(false), 5000);
  }

  // ✅ Speech Recognition
  let SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  let Recognition = new SpeechRecognition();
  Recognition.lang = language;   // listen in user’s language
  Recognition.continuous = true;

  Recognition.onresult = (e) => {
    let currentIndex = e.resultIndex;
    let transcript = e.results[currentIndex][0].transcript;

    setPrompt(transcript); // show what user said
    takeCommand(transcript.toLowerCase()); // handle command
  };

  // ✅ Handle Commands
  function takeCommand(message) {
    if (message.includes("open youtube")) {
      speak("YouTube उघडत आहे.");
      setPrompt("YouTube उघडत आहे...");
      setResponse(true);
      window.open("https://www.youtube.com", "_blank");
    } 
    else if (message.includes("open google")) {
      speak("Google उघडत आहे.");
      setPrompt("Google उघडत आहे...");
      setResponse(true);
      window.open("https://www.google.com", "_blank");
    } 
    else if (message.includes("open whatsapp")) {
      speak("WhatsApp उघडत आहे.");
      setPrompt("WhatsApp उघडत आहे...");
      setResponse(true);
      window.open("https://web.whatsapp.com", "_blank");
    } 
    else if (message.includes("open email")) {
      speak("ईमेल उघडत आहे.");
      setPrompt("ईमेल उघडत आहे...");
      setResponse(true);
      window.open("https://mail.google.com", "_blank");
    } 
    else if (message.includes("date")) {
      let date = new Date().toLocaleDateString(language);
      speak(date);
      setPrompt(date);
      setResponse(true);
    } 
    else if (message.includes("time")) {
      let time = new Date().toLocaleTimeString(language);
      speak(time);
      setPrompt(time);
      setResponse(true);
    } 
    else if (message.includes("day")) {
      let day = new Date().toLocaleDateString(language, { weekday: "long" });
      speak(day);
      setPrompt(day);
      setResponse(true);
    } 
    else if (message.includes("month")) {
      let month = new Date().toLocaleDateString(language, { month: "long" });
      speak(month);
      setPrompt(month);
      setResponse(true);
    } 
    else if (message.includes("year")) {
      let year = new Date().getFullYear().toString();
      speak(year);
      setPrompt(year);
      setResponse(true);
    } 
    else if (message.includes("who are you") || message.includes("tell me about yourself")) {
      let reply = "मी एक वर्च्युअल असिस्टंट आहे."; // Example in Marathi
      speak(reply);
      setPrompt(reply);
      setResponse(true);
    } 
    else if (message.includes("weather")) {
      let reply = "आज हवामान छान आहे."; // Example in Marathi
      speak(reply);
      setPrompt(reply);
      setResponse(true);
    } 
    else {
      aiResponse(message); // default AI handling
    }

    setTimeout(() => setSpeaking(false), 5000);
  }

  // ✅ Context Values
  let value = {
    Recognition,
    speaking, setSpeaking,
    prompt, setPrompt,
    response, setResponse,
    language, setLanguage
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
}

export default UserContext;
