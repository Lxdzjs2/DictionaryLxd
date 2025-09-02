import './App.css'
import WordCard from "./components/WordCard.jsx";
import { dataWords } from "./data/words.js";
import {useState} from "react";

function App() {


    const wordData = dataWords;
    wordData.length = 10;




  return (
    <>
      <WordCard />
        <p className='block text-center mt-10 font-bold text-2xl text-white/40 '>Examples</p>
        <div className="text-white flex justify-center gap-4 w-full mt-10">
            {wordData.map((word, i ) => (
                <button key={i} className='bg-gray-700/50 border-3 rounded-2xl shadow-2xl border-gray-500 px-2 py-3 cursor-pointer'>#{word}</button>
            ))}
        </div>
    </>
  )
}

export default App
