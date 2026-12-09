import classnames from 'classnames' 

import React from 'react'

export default function Container({className, children, ...rest}) {
  return (
    <div className={classnames("mx-auto max-w-screen-3xl w-full px-5", className)} {...rest}>
        {children}
    </div>
  )
}
