import React from 'react'
import { createContext } from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'
const apiValue= createContext()
function AllData({ children }) {
    const [text, setText] = useState([]);

useEffect(() => {
    axios.get('https://dummyjson.com/products')
    .then((result) => {
        setText(result.data.products);
    })
}, []);

  return (
    <apiValue.Provider value={text}>
      {children}
    </apiValue.Provider>
  )
}

export {AllData,apiValue};