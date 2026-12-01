import React from "react";
import { CartProvider } from "react-use-cart";

function cart() {
  const {
    items,
    isEmpty,
    totalUniqueItems,
    totalItems,
    cartTotal,
    updateItemQuantity,
    removeItem,
    emptyCart,
  } = useCart();
  return( 
  <div>
    {/*loop items*/}
    </div>
    )
}
function AllCart() {
  return <CartProvider>{/*navbar Here*/}</CartProvider>;
}

export default AllCart;
