
// Build a simple login form with two controlled input 
// fields (username and password) using useState. 
// After the user clicks the 'Login' 
// button, use useRef to clear and focus the username field.

import React from 'react'
import { useState, useRef } from 'react'

function Loginform() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const usernameRef = useRef(null)

  function handleSubmit(e) {
    e.preventDefault();
    usernameRef.current.focus();
    setUsername('')
    setPassword('')
  }

  return (
    <>
     {(!username || !password) && <p>Please fill in both fields</p>}

      <form onSubmit={handleSubmit}>
        <div>Loginform</div>
        <label htmlFor='username'>Username:</label>
        <input
          id='username'
          ref={usernameRef}
          type='text'
          placeholder='username'
          value={username}
          onChange={(e) => setUsername(e.target.value)}></input>
        <label htmlFor="password">Password:</label>
        <input type='password' placeholder='password' value={password} onChange={(e) => setPassword(e.target.value)}></input>
        <button type='submit'>Login</button>
      </form>
    </>
    
  )

}
      export default Loginform
