import React, { useState } from 'react'
import { X } from 'lucide-react';

const App = () => {

  const [title,setTitle] = useState('')
  const [detail,setDetail] = useState('')

  const [task,setTask] =useState([])

  const submitHandler = (e)=>{
     e.preventDefault();

     const copyTask = [...task];
     copyTask.push({title,detail})
     setTask(copyTask)

     console.log(task)
     setTitle('')
     setDetail('')
  }

  const deleteNote = (idx)=>{
    const copyTask = [...task]
    // console.log(copyTask[idx]);
      copyTask.splice(idx,1)
      setTask(copyTask);
  }

  return (
    <div className='h-screen lg:flex  bg-black text-white'>

     

      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className='flex gap-4 lg:w-1/2 flex-col items-start p-10 '>

        <h1 className='text-4xl font-bold'>Add Notes</h1>

          {/* first input for heading */}

         <input type="text"
         placeholder='Enter Notes Heading'
         className='px-5 w-full py-2 font-medium border-2 rounded outline-none '
         value={title}
         onChange={(e)=>{
             setTitle(e.target.value)
           
         }}
          />

        {/* Detailed input */}

       <textarea type="text" 
      className='px-5 w-full font-medium h-40 py-2 flex items-start flex-row border-2 rounded outline-none'
       placeholder='Write Details'
       value={detail}
       onChange={(e)=>{
           setDetail(e.target.value)
       }}
       />

       <button className='bg-white active:scale-95 text-black font-medium w-full px-5 py-2 outline-none'>Add Note</button>

      </form>

      <div className='lg:w-1/2 lg:border-l p-10'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-5 h-[90%] overflow-auto '>
            {task.map(function(elem,idx){

              return <div key={idx} className="card flex flex-col justify-between items-start relative h-52 w-40 py-10 pb-5 px-4 rounded-2xl  bg-cover text-black bg-[url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')]">
                  <div>
                     <h3 className='leading-tight font-bold text-lg'>{elem.title}</h3>
                     <p className='mt-2 leading-tight text-xs text-gray-700 font-semibold'>{elem.detail}</p>
                  </div>
                 <button onClick={()=>{
                  deleteNote(idx)
                 }} className='cursor-pointer active:scale-95 w-full py-1 text-xs rounded font-bold bg-red-600 text-white'>Delete note</button>
              </div>
           
            })}
           
        </div>
        
      </div>
    </div>
  )
}

export default App
