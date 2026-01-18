import React from "react";
import { useState } from "react";

const Login = ({handleLogin}) => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submitHandler =(e)=>{
    e.preventDefault()
    handleLogin(email,password )
    setEmail("")
    setPassword("")
    
  }

  return (
    <div className='flex h-screen w-screen items-center justify-center'>
      <div className='border-2 border-emerald-600 rounded-xl p-20'>
        <form onSubmit={(e)=>{
          submitHandler(e)
        }}
        className='flex flex-col items-center justify-center'>
          <input required onChange={(e)=>{
            setEmail(e.target.value)
          }}
            className=' outline-none bg-transparent placeholder:text-gray-400 border-2 border-emerald-600 rounded-full text-xl py-3 px-5'
            type='email'
            value={email}
            placeholder='Enter your Email'
          />
          <input required  onChange={(e)=>{
            setPassword(e.target.value)
          }}
            className='outline-none bg-transparent placeholder:text-gray-400 border-2 border-emerald-600 rounded-full text-xl py-3 px-5 mt-5'
            type='password'
            value={password}
            placeholder='Enter your password'
          />
          <button type="submit" className='mt-7 text-white outline-none placeholder:text-white border-none border-2 bg-emerald-600 rounded-full text-lg py-2 px-8 w-full hover:bg-emerald-700 font-semibold'>
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
