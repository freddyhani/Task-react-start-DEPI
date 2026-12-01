// import React, { useContext } from 'react';
import { CartProvider } from "react-use-cart";
// import { apiValue } from './Data/AllData';
function App() {
  // const data= useContext(apiValue);
  return (
    <CartProvider>
      Test
    </CartProvider>
  );
}

export default App;
