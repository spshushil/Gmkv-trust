const actions=[

"👥 Membership",

"❤️ Donate",

"📅 Gallery",

"📍 Branches",

"☎ Contact"

];

export default function QuickActions({onClick}:any){

return(

<div className="flex flex-wrap gap-2">

{

actions.map(action=>(

<button

key={action}

onClick={()=>onClick(action)}

className="rounded-full border px-4 py-2 hover:bg-teal-600 hover:text-white transition"

>

{action}

</button>

))

}

</div>

)

}