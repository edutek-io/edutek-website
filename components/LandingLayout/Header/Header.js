import React, { useState, useRef, useEffect } from 'react'
import classnames from 'classnames'
import MenuMobile from './MenuMobile'
import useI18n from '../../../hook/useI18n'
import { useRouter } from 'next/router'
import Link from 'next/link'
import Image from 'next/image'
import PropTypes from 'prop-types';
import { URL_TRY_IT_FOR_FREE } from '../../../config'
import {DOCS_LINK, DOCS_LINK_VI} from '../../../constants'

export default function Header({ headerHasBackground }) {
  const router = useRouter()
  const { pathname } = router;
  const { locale } = router
  const t = useI18n()

  const handleLanguageToggle = () => {
    switch (locale) {
      case "vi":
        router.push({route: router.pathname, query: router.query}, router.asPath, { locale: "en", scroll: false })
        break
      case "en":
        router.push({route: router.pathname, query: router.query}, router.asPath, { locale: "vi", scroll: false })
        break
    }
  }

  const MENU_ITEM = [
    {
      title: t.menu.home,
      route: 'home',
    },
    {
      title: t.menu.about,
      route: 'introduce',
    },
    {
      title: t.menu.feature,
      route: 'feature',
    },
    {
      title: t.menu.news,
      isLink: true,
      route: '/news',
    },
    {
      title: t.docs,
      isLink: true,
      openInNewTab: true,
      route: router.locale === 'vi' ? DOCS_LINK_VI : DOCS_LINK
    },
    {
      title: t.faq,
      isLink: true,
      route: '/faq',
    },
    {
      title: t.menu.contact,
      route: 'contact',
    },
  ]

  const [visibleSection, setVisibleSection] = useState()
  const [hasBackground, setHasBackground] = useState(false)
  const [idSelected, setIdSelected] = useState('')
  const headerRef = useRef(null)

  const getDimensions = ele => {
    const { height } = ele.getBoundingClientRect();
    const offsetTop = ele.offsetTop;
    const offsetBottom = offsetTop + height;

    return {
      height,
      offsetTop,
      offsetBottom,
    };
  }

  const handleClick = (id) => {
    if (pathname !== '/') {
      router.push('/')
      setIdSelected(id)
    } else {
      router.replace({
        query: {
          section: id
        }
      })
    }
  }

  useEffect(() => {
    if (pathname === '/' && idSelected) {
      router.replace({
        query: {
          section: idSelected
        }
      })
      setIdSelected('')
    }
  }, [idSelected, router])

  useEffect(() => {
    const { height } = getDimensions(headerRef.current)
    window.scrollTo(0, document.getElementById(router.query.section)?.offsetTop - height);
  }, [router])

  useEffect(() => {
    const handleScroll = () => {
      const { height: headerHeight } = getDimensions(headerRef.current);
      const scrollPosition = window.scrollY + headerHeight + 10;

      if (window.scrollY > headerHeight) {
        setHasBackground(true)
      } else {
        setHasBackground(false)
      }

      const selected = MENU_ITEM.find(({ route }) => {
        const ele = document.getElementById(route)
        if (ele) {
          const { offsetBottom, offsetTop } = getDimensions(ele);
          return scrollPosition > offsetTop && scrollPosition < offsetBottom;
        }
      });

      if (selected && selected.route !== visibleSection) {
        setVisibleSection(selected.route);
      } else if (!selected && visibleSection) {
        setVisibleSection(undefined);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, {passive: true});
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [visibleSection]);

  useEffect(() => {
      setVisibleSection("");
  }, [router.pathname])

  return (
    <div
      className={classnames("w-full fixed left-0 top-0 z-9 text-white py-3", {
        "bg-white header-shadow": hasBackground,
      },
        { 'bg-white header-shadow': headerHasBackground }
      )}
      ref={headerRef}
      id="header"
    >
      <div className="md:px-16 px-5 w-full flex justify-between gap-3">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center ">
            <Link href="/">
              <a className="w-32 h-10 mr-5">
                {
                  (hasBackground || headerHasBackground) ? (
                      <div className={"relative w-[128px] h-[40px]"}>
                        <Image src="/images/logo.svg" layout="fill" objectFit="cover" alt="logo" priority/>
                      </div>
                  ) : (
                      <div className={"relative w-[128px] h-[50px]"}>
                        <Image src="/images/logo1.svg" layout="fill" objectFit="cover" alt="logo" priority/>
                      </div>
                  )
                }
              </a>
            </Link>
          </div>
          <div className="flex gap-4 items-center">
            {
              MENU_ITEM.map((item, index) => {
                return (
                    <div
                        style={{
                          color: !hasBackground && !headerHasBackground ? "#fff" : "#505050"
                        }}
                        key={index}
                        className={classnames("group  hover:text-primary cursor-pointer xl:block hidden", {
                          "text-primary": item.route === visibleSection
                        })}
                        onClick={() => {
                          if (item?.isLink) {
                            if (item?.openInNewTab) {
                              window.open(item.route, '_blank')
                            } else {
                              router.push(item.route)
                            }
                          } else {
                            handleClick(item.route)
                          }
                        }}
                    >
                      <div className="py-4 relative whitespace-nowrap">
                        {item.title}
                        <span
                            style={{
                              background: !headerHasBackground && !hasBackground && "#fff"
                            }}
                            className={classnames("w-full absolute bottom-0 left-0 h-1 bg-primary group-hover:w-full transition-all ease-linear duration-300", {
                              "w-0": item.route !== visibleSection && router.pathname !== item.route,
                              "w-full": router.pathname === item.route
                            })}>
                    </span>
                      </div>
                    </div>
                )
              })
            }
          </div>
          <div className="flex items-center gap-4">
            <a href={URL_TRY_IT_FOR_FREE} target="_blank" rel="noopener noreferrer"
                className={classnames("xl:block hidden bg-primary rounded-lg py-2 px-4 whitespace-nowrap text-white transition-all ease-linear duration-200 hover:bg-secondary")}>
              {t["Start Free Now"]}
            </a>

            <div className="group cursor-pointer xl:block hidden h-14 relative"
                 onClick={() => handleLanguageToggle()}>
              <div className="py-4">
                <div className="w-[30px] h-[21px] relative">
                  <Image src={locale === "en" ? "/images/icon/en-us.png" : "/images/icon/vi-vn.png"} alt="icon"
                         layout="fill" objectFit="cover" priority/>
                </div>
                <span
                    style={{
                      background: !headerHasBackground && !hasBackground && "#fff",
                    }}
                    className="w-0 absolute bottom-0 left-0 h-1 bg-primary group-hover:w-full transition-all ease-linear duration-300"></span>
              </div>
            </div>
          </div>
        </div>
        <MenuMobile headerRef={headerRef} headerHasBackground={headerHasBackground}/>
      </div>
    </div>
  )
}


Header.propTypes = {
  fixedheader: PropTypes.bool,
}
