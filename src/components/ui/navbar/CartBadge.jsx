import React from 'react'
import dummy from '../../../data/dummy';

function CartBadge({path}) {
  return (
    <span className={` ${path === "/cart"? " font-semibold   relative   left-12 md:left-16 -top-6.5 md:-top-4 md:w-4 h-4 text-sm flex items-center justify-center bg-primary/60 p-1 rounded-full": "hidden" }`}>
      {dummy.length}
    </span>
  )
}

export default CartBadge;