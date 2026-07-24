export default function TypingIndicator(){

return(

<div className="flex">

<div className="bg-gray-100 rounded-3xl rounded-tl-md px-4 py-3">

<div className="flex gap-2">

<div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce"/>

<div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce delay-100"/>

<div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce delay-200"/>

</div>

</div>

</div>

)

}