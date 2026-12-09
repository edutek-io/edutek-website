import React from 'react';
import { Mail } from 'react-feather';
import {
    EmailShareButton,
    FacebookShareButton,
    LinkedinShareButton,
    TelegramShareButton,
    TwitterShareButton,
} from 'react-share';
import classNames from 'classnames';
import useI18n from "../../hook/useI18n";
import { FaFacebookF, FaTelegramPlane, FaTwitter, FaLinkedin } from "react-icons/fa";

const ListShare = ({ className, shareUrl }) => {

    const t = useI18n();

    return (
        <div className={classNames("flex items-center w-full", className)}>
            <span className={"text-sm-md text-gray1 mr-3 sm:block hidden"}>
                {t.button.share}
            </span>
            <div>
                <FacebookShareButton url={shareUrl} className={"mr-3 sm:mb-3 mb-0"}>
                    <div className="w-10 h-10 rounded-full border border-gray3 sm:mb-0 flex items-center justify-center bg-white hover:bg-[#3B5998] text-[#3B5998] hover:text-white transition-all ease-linear duration-200">
                        <FaFacebookF size={18} className='bx bxl-facebook text-xl'></FaFacebookF>
                    </div>
                </FacebookShareButton>

                <TelegramShareButton url={shareUrl} className={"mr-3 sm:mb-3 mb-0"}>
                    <div className="w-10 h-10 rounded-full border border-gray3 sm:mb-0 flex items-center justify-center bg-white hover:bg-[#229ED9] text-[#229ED9] hover:text-white transition-all ease-linear duration-200">
                        <FaTelegramPlane size={18} className='bx bxl-telegram text-xl'></FaTelegramPlane>
                    </div>
                </TelegramShareButton>

                <TwitterShareButton url={shareUrl} className={"mr-3 sm:mb-3 mb-0"}>
                    <div className="w-10 h-10 rounded-full border border-gray3 sm:mb-0 flex items-center justify-center bg-white hover:bg-[#1DA1F2] text-[#1DA1F2] hover:text-white transition-all ease-linear duration-200">
                        <FaTwitter size={18} className='bx bxl-twitter text-xl'></FaTwitter>
                    </div>
                </TwitterShareButton>

                <EmailShareButton url={shareUrl} className={"mr-3 sm:mb-3 mb-0"}>
                    <div className="w-10 h-10 rounded-full border border-gray3 sm:mb-0 flex items-center justify-center bg-white hover:bg-[#c71610] text-[#c71610] hover:text-white transition-all ease-linear duration-200">
                        <Mail size={20} />
                    </div>
                </EmailShareButton>

                <LinkedinShareButton url={shareUrl} className={"sm:mb-0 mb-3"}>
                    <div className="w-10 h-10 rounded-full border border-gray3 flex items-center justify-center bg-white hover:bg-[#0e76a8] text-[#0e76a8] hover:text-white transition-all ease-linear duration-200">
                        <FaLinkedin size={18} className='bx bxl-linkedin-square text-xl'></FaLinkedin>
                    </div>
                </LinkedinShareButton>
            </div>
        </div>
    );
};

export default ListShare;
