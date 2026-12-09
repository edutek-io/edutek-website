import React from 'react';

const FullPageLayout = ({ children }) => {
    return (
        <div style={{ minHeight: 'calc(100vh - 80px)' }} className="flex flex-col justify-center">
            {children}
        </div>
    );
};

export default FullPageLayout;
