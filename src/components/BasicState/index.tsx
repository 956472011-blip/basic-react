import { useState } from 'react'
interface BasicStateProps {
    title: string
    render?: () => React.ReactNode  
}
   
   export  const BasicState = (props:BasicStateProps)=>{
       const [person, setPerson] = useState({ name: 'John', age: 20 })    
       
        const age = person.age;
        const name = person.name;

        const handleAdd = () => {
          setPerson((prev) => {
            return {
              ...prev,
              age: prev.age + 1,
              name: prev.name + '1'
            }
          })
        }

        return <div>  你现在多少岁: {age} {name} <button onClick={handleAdd}>点击</button></div>
    }   