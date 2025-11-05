


import React from "react";
import { StatsDisplayProps } from "../../types";

export const StatsDisplay:React.FC<StatsDisplayProps>=({stats,showReadingTime})=>{
return(
<div className="mt-3 p-1 border border-gray-300 rounded bg-gray-100">
<p>Chars: {stats.characterCount}</p>
<p>Words: {stats.wordCount}</p>
{showReadingTime ? <p>Read Time: {stats.readingTime.toFixed(1)} min</p>:null}
</div>
)
}
