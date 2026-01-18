import React, { useContext, useState } from "react";
import CompleteTask from "../TaskList/CompleteTask";
import { AuthContext } from "../../context/AuthProvider";

const CreateTask = () => {

  const [userData,setUserData] =  useContext(AuthContext)

  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const [empName, setEmpName] = useState('')
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')


  const [newTask, setNewTask] = useState({})

  const submitHandler = (e)=>{
    e.preventDefault()
    

    setNewTask({title,description,date,category,active:false,newTask:true,completed:false,failed:false});

    const data = userData
    
    data.forEach((elem)=>{
      if(empName == elem.firstname){
        elem.tasks.push(newTask)
        elem.taskNumbers.newTask = elem.taskNumbers.newTask+1
      }
    })

    setUserData(data)

 
    localStorage.setItem('employees',JSON.stringify(data))

    setDescription('')
    setCategory('')
    setDate('')
    setEmpName('')
    setTitle('')


  }
  return (
    <div className='p-5 bg-[#1c1c1c] mt-5 rounded'>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className='flex flex-wrap w-full items-start justify-between'>
        <div className='w-1/2'>
          <div>
            <h3 className='text-sm text-gray-300 mb-0.5'>Task Title</h3>
            <input onChange={(e)=>{
              setTitle(e.target.value)
            }}
            value={title}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border border-gray-400 mb-4'
              type='text'

              placeholder='Make a UI design'
            />
          </div>

          <div>
            <h3 className='text-sm text-gray-300 mb-0.5'>Date</h3>
            <input onChange={(e)=>{
              setDate(e.target.value)
            }}
            value={date}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border border-gray-400 mb-4'
              type='date'
            />
          </div>
          <div>
            <h3 className='text-sm text-gray-300 mb-0.5'>Assign To</h3>
            <input onChange={(e)=>{
              setEmpName(e.target.value)
            }}
            value={empName}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border border-gray-400 mb-4'
              type='text'
              placeholder='Employee Name'
            />
          </div>
          <div>
            <h3 className='text-sm text-gray-300 mb-0.5'>Category</h3>
            <input onChange={(e)=>{
              setCategory(e.target.value)
            }}
            value={category}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border border-gray-400 mb-4'
              type='text'
              placeholder='Design, Dev, etc'
            />
          </div>
        </div>
        <div className='w-1/2 flex flex-col items-start'>
          <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
          <textarea onChange={(e)=>{
              setDescription(e.target.value)
            }}
            value={description}
            className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border border-gray-400 mb-4'
            cols='30'
            rows='10'
          ></textarea>
          <button className='bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full'>
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
