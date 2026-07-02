// Refactor an existing React form (for example, 
// a feedback form with name and message fields) to 
// use controlled components for both inputs, and add a button that, 
// when clicked, focuses the message input using useRef.


import React from 'react'
import {useState,useRef} from 'react'

function FeedbackForm() {
  const [name,setName] = useState('')
  const [message,setMessage] = useState('')
  const messageRef = useRef(null)


  function handleSubmit(e){
    e.preventDefault();
    
    setName('')
    setMessage('')
  }
  function focusMessage(){
   messageRef.current.focus();
  }
  return (
    <>
  
    <div>FeedbackForm</div>
    <input  type='text'
     placeholder='name' value={name}
     onChange={(e)=>{
       setName(e.target.value)  
    }}></input>
    <input ref={messageRef}  type='text' placeholder='message' 
    value={message} onChange={(e)=>setMessage(e.target.value)}></input>
    <button type='button' onClick={focusMessage}>Focus Message</button>
 
    </>
  )
}

export default FeedbackForm

