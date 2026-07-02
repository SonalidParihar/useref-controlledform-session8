
// Make a React component called AddToPlaylist where users can enter
//  a song name and click 'Add'. After adding, use useRef to focus 
// the input again so users can quickly add another song.
// <br><br><em><strong>Hint:</strong> Call inputRef.current.focus() 
// after updating the playlist.</em>


import React from 'react'
import { useState, useRef } from 'react'

function AddToPlaylist() {
  const [songname, setSongname] = useState('')
  const [listsong, setListsong] = useState([])
  const songnameRef = useRef(null)


  function handleClick() {
    if (!songname) {
      return
    }
    setListsong([...listsong, songname])
    songnameRef.current.focus()
    setSongname('')
  }
  return (
    <>
      <div>AddToPlaylist</div>
      <input type='text'
        ref={songnameRef}
        placeholder="enter song name"
        value={songname} onChange={(e) => {
          setSongname(e.target.value)
        }}

      ></input>
      <button onClick={handleClick}>Add</button>
      <ul>{listsong.map((val,id)=>{
        return <li key={id}> {val}</li>
        })}</ul>
    </>

  )
}

export default AddToPlaylist

