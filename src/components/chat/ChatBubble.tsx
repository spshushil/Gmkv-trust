interface Props {
  sender: "user" | "bot";
  text: string;
  time: string;
}

export default function ChatBubble({
  sender,
  text,
  time,
}: Props) {

  return (

<div
className={`flex ${
sender==="user"
?"justify-end"
:"justify-start"
}`}
>

<div
className={`max-w-[85%] rounded-3xl px-4 py-3 shadow

${
sender==="user"

?

"bg-gradient-to-r from-teal-500 to-cyan-600 text-white rounded-br-md"

:

"bg-white border rounded-tl-md"

}`}

>

<div className="whitespace-pre-line">

{text}

</div>

<div className="text-[10px] opacity-60 mt-2 text-right">

{time}

</div>

</div>

</div>

  );
}