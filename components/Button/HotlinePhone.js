import React from 'react';
import { HOTLINE_PHONE } from '../../config';

const HotlinePhone = () => {
    if (!HOTLINE_PHONE) return null;
    return (
        <div className={"fixed bottom-28 right-[24px] z-5"}>
            <a href={`tel:${HOTLINE_PHONE}`} className="outline-none">
                <i className="Phone"></i>
            </a>
        </div>
    );
};

export default HotlinePhone;
