import { URL_TRY_IT_FOR_FREE } from '../../../config'
import React, { useState, useEffect } from "react";
import { Menu, X } from "react-feather";
import classnames from "classnames";
import useI18n from "../../../hook/useI18n";
import { useRouter } from "next/router";
import Image from "next/image";
import Link from "next/link";
import {DOCS_LINK, DOCS_LINK_VI} from "../../../constants";

export default function MenuMobile({ headerRef, headerHasBackground }) {
  const router = useRouter();
  const { pathname } = router;
  const { locale } = router;
  const t = useI18n();

  const handleLanguageToggle = () => {
    switch (locale) {
      case "vi":
        router.push({ route: router.pathname, query: router.query }, router.asPath, { locale: "en", scroll: false })
        break
      case "en":
        router.push({ route: router.pathname, query: router.query }, router.asPath, { locale: "vi", scroll: false })
        break
    }
  };

  const MENU_ITEM = [
    {
      title: t.menu.home,
      route: "home",
    },
    {
      title: t.menu.about,
      route: "introduce",
    },
    {
      title: t.menu.feature,
      route: "feature",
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
      route: "contact",
    },
  ];

  const [open, setOpen] = useState(false);

  const closeMenu = () => {
    setOpen(false);
  };

  const [visibleSection, setVisibleSection] = useState();
  const [hasBackground, setHasBackground] = useState(false);
  const [idSelected, setIdSelected] = useState('')

  const getDimensions = (ele) => {
    const { height } = ele.getBoundingClientRect();
    const offsetTop = ele.offsetTop;
    const offsetBottom = offsetTop + height;

    return {
      height,
      offsetTop,
      offsetBottom,
    };
  };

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
    closeMenu();
  };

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
        setHasBackground(true);
      } else {
        setHasBackground(false);
      }

      const selected = MENU_ITEM.find(({ route }) => {
        const ele = document.getElementById(route);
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
      setVisibleSection("")
  }, [router.pathname])

  return (
    <div className="flex items-center xl:hidden">
      <div
        className="group hover:text-primary cursor-pointer mr-5 flex"
        onClick={() => handleLanguageToggle()}
      >
       <div className="w-[30px] h-[21px] relative">
         <Image
             src={
               locale === "en"
                   ? "/images/icon/en-us.png"
                   : "/images/icon/vi-vn.png"
             }
             alt="icon"
             layout="fill"
             objectFit="cover"
         />
       </div>
      </div>
      <Menu
        className={classnames("cursor-pointer", {
          "text-primary": hasBackground,
          "text-white": !hasBackground && !headerHasBackground
        }, {
          "text-primary": headerHasBackground
        })}
        size={32}
        onClick={() => setOpen(!open)}
      />
      {open && (
        <div
          className="z-40 background-mobile-menu fixed top-0 left-0 w-full h-full"
          onClick={closeMenu}
        />
      )}
      <div
        className={classnames(
          "h-screen px-5 transition-transform duration-200 shadow-lg absolute left-full z-50 bg-primary w-2/3 py-4",
          open && "transform -translate-x-full",
          !open && "transform -translate-x-0"
        )}
        style={{
          top: "0",
          position: "fixed",
          maxWidth: 520,
          overflowY: "auto",
        }}
      >
        <div className="flex flex-row justify-end">
          <div className="rounded p-1 cursor-pointer ml-0.5" onClick={closeMenu}>
            <X color="white" />
          </div>
        </div>

        {MENU_ITEM.map((item, index) => {
          return (
            <div
              key={index}
              className={classnames(
                "text-lg text-white py-1 mb-6 cursor-pointer text-center",
                // {
                //   "border-b-2 border-b-white": item.route === visibleSection || router.pathname === item.route,
                // }
                  {
                    "text-secondary font-bold": router.pathname === item.route || item.route === visibleSection,
                  }
              )}
              onClick={() => {
                if (item?.isLink) {
                  if (item?.openInNewTab) {
                    window.open(item.route, '_blank')
                  } else {
                    closeMenu()
                    router.push(item.route)
                  }
                } else {
                  handleClick(item.route)
                }
              }}
            >
              {item.title}
            </div>
          );
        })}

        <div className="mb-4 text-center bg-secondary py-3 rounded-lg text-lg text-white cursor-pointer" onClick={() => {
          window.open(URL_TRY_IT_FOR_FREE, '_blank', 'noopener')
          closeMenu()
        }}>
          {t["Start Free Now"]}
        </div>

      </div>
    </div>
  );
}
