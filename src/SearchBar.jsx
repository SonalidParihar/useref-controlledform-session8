
1.
// Create a React component called SearchBar 
// with an input field and a button. 
// Use useRef to focus the input field 
// automatically when the component mounts.

import React from 'react'
import { useRef, useEffect } from 'react'


function SearchBar() {

  const inputRef = useRef(null)
  useEffect(() => {
    inputRef.current.focus();
  }, [])
  return (
    <>
  
      <div>SearchBar</div>
      <input ref={inputRef} type='text' placeholder='search products' ></input>
    
    </>
  )
}

export default SearchBar
