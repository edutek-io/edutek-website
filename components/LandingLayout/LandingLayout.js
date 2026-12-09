import React from 'react'
import Header from './Header/Header'
import Footer from './Footer/Footer'
import classnames from 'classnames'
import PropTypes from 'prop-types';

const LandingLayout = ({ children, className, headerHasBackground, showMapFooter, footerClassName }) => {
  return (
    <div className={classnames("relative overflow-hidden min-h-screen", className)}>
        <Header headerHasBackground={headerHasBackground} />
        <div>
            {children}
        </div>
        <Footer showMap={showMapFooter} className={footerClassName} />
    </div>
  )
}

LandingLayout.propTypes = {
  className: PropTypes.string,
    footerClassName: PropTypes.string,
  showFooter: PropTypes.bool,
  headerHasBackground: PropTypes.bool,
  showMapFooter: PropTypes.bool,
}

LandingLayout.defaultProps = {
    headerHasBackground: false,
    showMapFooter: true,
    footerClassName: "",
}

export default LandingLayout;
