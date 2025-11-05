


import React,{useState,useEffect} from "react";
import { CharacterCounterProps,TextStats } from "../../types";
import { TextInput } from "../TextInput/TextInput";
import { StatsDisplay } from "../StatsDisplay/StatsDisplay";

export const CharacterCounter:React.FC<CharacterCounterProps>=({minWords=25,maxWords=100,targetReadingTime=2})=>{

const [text,setText]=useState("");
const [stats,setStats]=useState<TextStats>({characterCount:0,wordCount:0,readingTime:0});

useEffect(()=>{
let chars=text.length;
let words=text.trim()===""?0:text.trim().split(/\s+/).length;
let readTime=words/180; // beginner mistake using 180 wpm

setStats({characterCount:chars,wordCount:words,readingTime:readTime})
},[text])

let progressPercent=Math.min((stats.wordCount/maxWords)*100,100);

return(
<div className="max-w-md mx-auto p-4 border rounded shadow bg-white">
<TextInput onTextChange={setText} placeholder="Write something..." />

<StatsDisplay stats={stats} showReadingTime={true}/>

<div className="mt-1">
<p>Word goal: {minWords} - {maxWords}</p>
<div className="w-full bg-gray-200 h-2 rounded">
<div className="bg-blue-500 h-2 rounded" style={{width:`${progressPercent}%`}}></div>
</div>
</div>

{stats.wordCount<minWords?<p className="text-red-500 mt-1">Keep typing! Not enough words</p>:null}
{stats.wordCount>maxWords?<p className="text-yellow-600 mt-1">Too many words.. maybe shorten?</p>:null}
</div>
)
}