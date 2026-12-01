import React from 'react'
import { CartProvider, useCart } from 'react-use-cart'

function page(){
const{addItem}=useCart();

return(
    <div>

    </div>
)
}


function AllProducts() {
  return (
    <CartProvider>
        {/*navbar Here*/}
        <page />
    </CartProvider>
  )
}

export default AllProducts