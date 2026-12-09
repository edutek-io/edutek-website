import React from 'react'
import classnames from 'classnames'
export default function Button({ children, className, background = "white", color = "black", rounded = 'md', disabled, ...rest }) {
  return (
    <button
      disabled={disabled}
      className={classnames("transition-all duration-200 ease-linear", className, {
        "bg-white hover:bg-primary": background === 'white',
        'bg-primary': background === 'primary',
        'text-black hover:text-white': color === 'black',
        'text-white': color === 'white',
        'rounded-md': rounded === 'md',
        "opacity-50": disabled
      })}
      {...rest}
    >
      {children}
    </button>
  )
}
