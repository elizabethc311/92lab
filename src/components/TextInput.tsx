

import React from "react";
import { TextInputProps } from "../../types";

export const TextInput:React.FC<TextInputProps>=({onTextChange,placeholder="Type here...",initialValue=""})=>{
return(
<div className="w-full mb-2">
<textarea
className="w-full p-2 border border-gray-400 rounded focus:ring-1 focus:ring-blue-300"
placeholder={placeholder}
defaultValue={initialValue}
onChange={e=>onTextChange(e.target.value)}
rows={4}
/>
</div>
)
}