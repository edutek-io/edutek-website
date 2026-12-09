import { Fragment } from 'react'
import { Menu, Transition } from '@headlessui/react'
import PropTypes from "prop-types";
import { Mail } from 'react-feather';
import {
    EmailShareButton,
    FacebookShareButton,
    LinkedinShareButton,
    TelegramShareButton,
    TwitterShareButton,
} from 'react-share';
import { FaFacebookF, FaTelegramPlane, FaTwitter, FaLinkedin } from "react-icons/fa";

const MenuShare = ({ shareUrl, onClick, children }) => {
    return (
        <div>
            <Menu as="div" className="relative inline-block text-left">
                <div>
                    <Menu.Button onClick={onClick}>
                        {children}
                    </Menu.Button>
                </div>
                <Transition
                    as={Fragment}
                    enter="transition ease-out duration-100"
                    enterFrom="transform opacity-0 scale-95"
                    enterTo="transform opacity-100 scale-100"
                    leave="transition ease-in duration-75"
                    leaveFrom="transform opacity-100 scale-100"
                    leaveTo="transform opacity-0 scale-95"
                >
                    <Menu.Items className="w-40 absolute right-0 bottom-10 rounded-md bg-white shadow-lg overflow-hidden focus:outline-none">
                        <Menu.Item>
                            <FacebookShareButton url={shareUrl} className={"w-full"}>
                                <div className="flex items-center p-2 w-full bg-white hover:bg-primary20 transition-all ease-linear duration-200">
                                    <div className="flex items-center justify-center mr-2 w-6 h-6">
                                        <FaFacebookF size={20} className='bx bxl-facebook text-[#3B5998] text-2xl font-bold'></FaFacebookF>
                                    </div>
                                    <span className="text-sm-md text-gray1">
                                        Facebook
                                    </span>
                                </div>
                            </FacebookShareButton>
                        </Menu.Item>

                        <Menu.Item>
                            <TelegramShareButton url={shareUrl} className={"w-full"}>
                                <div className="flex items-center p-2 w-full bg-white hover:bg-primary20 transition-all ease-linear duration-200">
                                    <div className="flex items-center justify-center mr-2 w-6 h-6">
                                        <FaTelegramPlane size={20} className='bx bxl-telegram text-[#229ED9] text-2xl font-bold'></FaTelegramPlane>
                                    </div>
                                    <span className="text-sm-md text-gray1">
                                    Telegram
                                </span>
                                </div>
                            </TelegramShareButton>
                        </Menu.Item>

                        <Menu.Item>
                            <TwitterShareButton url={shareUrl} className={"w-full"}>
                                <div className="flex items-center p-2 w-full bg-white hover:bg-primary20 transition-all ease-linear duration-200">
                                    <div className="flex items-center justify-center mr-2 w-6 h-6">
                                        <FaTwitter size={20} className='bx bxl-twitter text-[#1DA1F2] text-2xl font-bold'></FaTwitter>
                                    </div>
                                    <span className="text-sm-md text-gray1">
                                    Twitter
                                </span>
                                </div>
                            </TwitterShareButton>
                        </Menu.Item>

                        <Menu.Item>
                            <EmailShareButton url={shareUrl} className={"w-full"} openShareDialogOnClick>
                                <div className="flex items-center p-2 w-full bg-white hover:bg-primary20 transition-all ease-linear duration-200">
                                    <div className="flex items-center justify-center mr-2 w-6 h-6">
                                        <Mail className="bx bxl-gmail text-[#c71610] text-2xl font-bold" />
                                    </div>
                                    <span className="text-sm-md text-gray1">
                                    Gmail
                                </span>
                                </div>
                            </EmailShareButton>
                        </Menu.Item>

                        <Menu.Item>
                            <LinkedinShareButton url={shareUrl} className={"w-full"}>
                                <div className="flex items-center p-2 w-full bg-white hover:bg-primary20 transition-all ease-linear duration-200">
                                    <div className="flex items-center justify-center mr-2 w-6 h-6">
                                        <FaLinkedin size={20} className='bx bxl-linkedin-square text-[#0e76a8] text-2xl font-bold'></FaLinkedin>
                                    </div>
                                    <span className="text-sm-md text-gray1">
                                    Linkedin
                                </span>
                                </div>
                            </LinkedinShareButton>
                        </Menu.Item>
                    </Menu.Items>
                </Transition>
            </Menu>
        </div>
    );
};

MenuShare.propTypes = {
    open: PropTypes.bool,
    shareUrl: PropTypes.string,
}

MenuShare.defaultProps = {
    open: false,
    shareUrl: '',
}

export default MenuShare;
