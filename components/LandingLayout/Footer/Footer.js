import React, { useState } from 'react'
import Input from '../../Input/Input'
import {SOCIAL_NETWORL_CONTACT, DOCS_LINK, DOCS_LINK_VI} from '../../../constants/index'
import Button from '../../Button/Button'
import useI18n from '../../../hook/useI18n'
import classnames from 'classnames'
import contactApi from '../../../api/contactApi'
import { showToastError, showToastSuccess } from '../../CustomToast/CustomToast'
import Link from 'next/link'
import { validateEmailRegex } from '../../../utils/index';
import Address from '../../../modules/Footer/Address'
import { useRouter } from 'next/router';
import PropTypes from 'prop-types';
import Image from "next/image";
import { ArrowRight } from "react-feather";

export default function Footer({ showMap, className }) {
  const t = useI18n()
  const router = useRouter();
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [message, setMessage] = useState("")
  const [validateName, setValidateName] = useState(true)
  const [validateEmail, setValidateEmail] = useState(true)
  const [validatePhone, setValidatePhone] = useState(true)
  const [validateMessage, setValidateMessage] = useState(true)

  const validate = () => {
    if (name === "") {
      setValidateName(false)
    }
    else {
      setValidateName(true)
    }
    if (email === "") {
      setValidateEmail(false)
    } else {
      if (!validateEmailRegex(email)) {
        showToastError(t.notify.invalidEmail)
        setValidateEmail(false)
      } else {
        setValidateEmail(true)
      }
    }
    if (phone === "") {
      setValidatePhone(false)
    }
    else {
      setValidatePhone(true)
    }
    if (message === "") {
      setValidateMessage(false)
    } else {
      setValidateMessage(true)
    }
  }


  const handleSubmit = async (e) => {
    e.preventDefault()
    validate()
    if (validateName || validateEmail || validatePhone || validateMessage) {
      try {
        await contactApi.regisNotifycation({
          name,
          email,
          phone,
          message
        })
        showToastSuccess(t.notify.successRegis)
        setName("")
        setEmail("")
        setMessage("")
        setPhone("")
      } catch (err) {
        console.log(err);
      }
    }
  }

  return (
      <div className={className}>
        {
          showMap ? <Address/> : null
        }
        <div
            id="contact"
            className="w-full  relative overflow-hidden"
        >
          <Image src={'/images/footer/background.webp'} layout="fill" objectFit="cover" objectPosition="center"
                 quality={100} alt="footer-background"/>
          <div className="sm:px-14 sm:py-9 p-5 relative">
            <p className="text-white font-bold text-xl mb-5">
              {t.footer.bookQuickConsult}
            </p>

            <form onSubmit={() => handleSubmit()}>
              <div className="flex mb-2.5">
                <div className="lg:w-1/2 w-full lg:mr-8">
                  <Input
                      onChange={(e) => setName(e.target.value)}
                      value={name}
                      className={classnames("mb-2.5 placeholder-white text-sm-md py-4", {
                        "border-red500": !validateName
                      })}
                      placeholder={t.fullName}
                      autoComplete="off"
                  />
                  <Input
                      onChange={(e) => setEmail(e.target.value)}
                      value={email}
                      className={classnames("placeholder-white text-sm-md py-4", {
                        "border-red500": !validateEmail
                      })}
                      placeholder={t.email}
                      autoComplete="off"
                  />
                </div>

                <div className="w-1/2 lg:block hidden">
                  <textarea
                      onChange={(e) => setMessage(e.target.value)}
                      value={message}
                      className={classnames("outline-0 text-white placeholder-white text-sm-md h-full w-full bg-transparent border-white border rounded-md py-4 px-2", {
                        "border-red500": !validateMessage
                      })}
                      placeholder={t.footer.message}
                      autoComplete="off"
                  />
                </div>

              </div>
              <div className="flex lg:flex-row flex-col">
                <div className="lg:w-1/2 lg:mr-8 w-full lg:mb-0 mb-2.5">
                  <Input
                      onChange={(e) => setPhone(e.target.value)}
                      value={phone}
                      className={classnames("placeholder-white text-sm-md py-4", {
                        "border-red500": !validatePhone
                      })}
                      placeholder={t.phoneNumber}
                      autoComplete="off"
                  />
                </div>

                <div className="w-full block lg:hidden">
                  <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className={classnames("outline-0 text-white placeholder-white text-sm-md lg:h-full h-32 w-full bg-transparent border-white border rounded-md py-4 px-2", {
                        "border-red500": !validateMessage
                      })}
                      placeholder={t.footer.message}
                      autoComplete="off"
                  />
                </div>

                <div className="lg:w-1/2 w-full">
                  <Button
                      onClick={e => handleSubmit(e)}
                      className="w-full h-full lg:py-0 py-3">
                    {t.button.send}
                  </Button>
                </div>
              </div>
            </form>
          </div>

        </div>
        <div className="max-w-screen-4xl mx-auto pt-12 lg:px-20 px-5 gap-3 items-center justify-center md:grid flex flex-wrap md:grid-cols-4 sm:grid-cols-3" id="footer">
          <div className="text-center col-span-2">
            <p className="text-2xl font-bold mb-3">
              {t.footer.name}
            </p>
            <p className="text-sm-md text-gray1 mb-2">
              {t.footer.addressValue}
            </p>
            <p className="text-sm-md text-gray1 ">
              {t.footer.phone}: <span className="font-bold">{t.footer.phoneValue}</span>
            </p>
            <p className="text-sm-md text-gray1 ">
              {t.footer.email}: <span className="font-bold">{t.footer.emailValue}</span>
            </p>
            <p className="text-sm-md text-gray1">
              {t.footer.taxCode}: <span className="font-bold">0316045504</span>
            </p>
            <div className="flex gap-1 justify-center mt-3">
              {
                SOCIAL_NETWORL_CONTACT.map((item, index) => {
                  return (
                      <Link href={item.linkContact} key={index}>
                        <a className={classnames("transition ease-linear duration-300 mr-2 sm:w-12 sm:h-12 w-10 h-10 rounded-full flex items-center justify-center text-3xl", item.className)}>
                          {item.icon}
                        </a>
                      </Link>
                  )
                })
              }
              <Link href="https://docs.edutek.io/">
                <a target="_blank" rel="noreferrer"
                   className={classnames("transition ease-linear duration-300 mr-2 sm:w-12 sm:h-12 w-10 h-10 rounded-full flex items-center justify-center text-3xl gitbook")}>
                  <svg width="30px" height="30px" viewBox="0 0 24 24" role="img" className='gitbook-icon'
                       xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M10.802 17.77a.703.703 0 1 1-.002 1.406.703.703 0 0 1 .002-1.406m11.024-4.347a.703.703 0 1 1 .001-1.406.703.703 0 0 1-.001 1.406m0-2.876a2.176 2.176 0 0 0-2.174 2.174c0 .233.039.465.115.691l-7.181 3.823a2.165 2.165 0 0 0-1.784-.937c-.829 0-1.584.475-1.95 1.216l-6.451-3.402c-.682-.358-1.192-1.48-1.138-2.502.028-.533.212-.947.493-1.107.178-.1.392-.092.62.027l.042.023c1.71.9 7.304 3.847 7.54 3.956.363.169.565.237 1.185-.057l11.564-6.014c.17-.064.368-.227.368-.474 0-.342-.354-.477-.355-.477-.658-.315-1.669-.788-2.655-1.25-2.108-.987-4.497-2.105-5.546-2.655-.906-.474-1.635-.074-1.765.006l-.252.125C7.78 6.048 1.46 9.178 1.1 9.397.457 9.789.058 10.57.006 11.539c-.08 1.537.703 3.14 1.824 3.727l6.822 3.518a2.175 2.175 0 0 0 2.15 1.862 2.177 2.177 0 0 0 2.173-2.14l7.514-4.073c.38.298.853.461 1.337.461A2.176 2.176 0 0 0 24 12.72a2.176 2.176 0 0 0-2.174-2.174"/>
                  </svg>
                </a>
              </Link>
            </div>
          </div>
          <div className="flex flex-col gap-2 whitespace-nowrap flex-1">
            <Link href="/privacy-policy">
              <a className="text-sm-md text-gray1 hover:text-primary">{t.footer.policy}</a>
            </Link>
            <Link href="/terms-conditions">
              <a className="text-sm-md text-gray1 hover:text-primary ">{t.footer.term}</a>
            </Link>
          </div>
          <div className="flex flex-col gap-2 whitespace-nowrap flex-1">
            <Link href="/faq"><a className="text-sm-md text-gray1 hover:text-primary ">{t.faq}</a></Link>
          </div>
        </div>
        <div className="text-center pb-6 mt-3">
          <p className="text-sm-md  ">
            {t.copyright}{new Date().getFullYear()} <span className="text-primary">Edutek.</span> {t.allrightReverse}
          </p>
        </div>
      </div>
  )
}

Footer.propTypes = {
  showMap: PropTypes.bool
}

Footer.defaultProps = {
  showMap: true
}
