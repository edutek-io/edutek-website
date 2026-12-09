import React from 'react'
import SpinnerCustom from '../SpinnerLoading/SpinnerCustom'
import PropTypes from 'prop-types'  

export default function LoadingComponent({ color, message }) {
  return (
    <div className="flex items-center justify-center min-w-screen min-h-screen">
        <div>
          <SpinnerCustom color={color} size={30} />
          {
            message && (
              <div className="mt-2 text-gray1">{message}</div>
            )
          }
        </div>
    </div>
  )
}


LoadingComponent.propTypes = {
  color: PropTypes.string,
  message: PropTypes.string,
}

LoadingComponent.defaultProps = {
  color: "primary",
}