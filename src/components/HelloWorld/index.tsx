import { useState } from 'react'
interface HelloWorldProps {
    title: string
    render?: () => React.ReactNode  
}
   
   export  const HelloWorld = ({title, render}:HelloWorldProps)=>{
       const [count, setCount] = useState(0)    
        return <div> 你好 {title} {count}   <button onClick={()=>{ setCount(count + 1) }}>点击</button>
        {render?.()}
        </div>
    }   