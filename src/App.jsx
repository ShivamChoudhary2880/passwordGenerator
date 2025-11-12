import { useCallback, useEffect, useRef, useState } from 'react'

import './App.css'

function App() {

  const [length, setLength] = useState(8);
  const [numAllow, setNumAllow] = useState(false);
  const [charAllow, setcharAllow] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef()

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numAllow) str += "1234567890"
    if (charAllow) str += "!@#$%^&*()_+-=[]{}|;:,.<>?/~";

    for (let i = 0; i <= length; i++){
      let char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char)
    }
    setPassword(pass)
  }, [length, numAllow, charAllow])

  useEffect(() => {
    passwordGenerator();
  }, [length, numAllow, charAllow]);

  const copyPasswordClip = useCallback(() => {
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  },[password])

  return (
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500'>
      <h1 className='text-white text-center text-2xl my-3'>Password generator</h1>
      <div className='flex shadow rounded-lg overflow-hidden mb-4 bg-white'>
        <input
          type="text"
          placeholder='Password'
          value={password}
          className='outline-none w-full py-1 px-3'
          readOnly
          ref={passwordRef}
        />
        <button
          onClick={copyPasswordClip}
          className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>
          copy
        </button>
      </div>
      <div className='flex justify-between items-center'>
        <div>
          <input
            type="range"
            min={8}
            max={50}
            value={length}
            className='cursor-pointer'
            onChange={(e)=>setLength(e.target.value)}
          />
          <label>Label:{length}</label>
        </div>
        <div>
          <input
            type="checkbox"
            defaultChecked={numAllow}
            onChange={() => { setNumAllow((prev) => !prev) }}
          />
          <label>Number</label>
        </div>
        <div>
          <input
            type="checkbox"
            defaultChecked={charAllow}
            onChange={()=>{setcharAllow((prev) => !prev)}}
          />
          <label>Checkbox</label>
        </div>
      </div>
    </div>
  )
}

export default App
