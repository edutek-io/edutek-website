import { FaFacebookF, FaYoutube } from "react-icons/fa";

export const DOCS_LINK = 'https://docs.edutek.io/'

export const DOCS_LINK_VI = 'https://huongdan.edutek.io/'

export const SOCIAL_NETWORL_CONTACT = [
    {
        icon: <FaFacebookF size={22} />,
        className: "facebook",
        linkContact: 'https://www.facebook.com/Edutek.io/',
    },
    {
        icon: <FaYoutube size={26} />,
        className: "youtube",
        linkContact: 'https://www.youtube.com/channel/UCetRdjilqotQSjLSaeWZTpA',
    },
]

export const ROUTE_LAYOUT = [
    '/',
]

export const ROUTE_HEADER_BACKGROUND = [
    '/terms-of-service',
    '/faq',
    '/privacy-policy',
    '/terms-conditions',
]

export const ROUTE_NEWS_LAYOUT = [
  '/news',
  '/news/[id]',
  '/[slug]'
]

export const ROUTE_SEO = [
    '/news/[id]'
]

export const LIMIT_ROW_PER_PAGE = 12

export const LIMIT_GET_NEWS_NEWEST = 5

export const PATH_LOGO_DEFAULT = '/images/edutek-logo.png';
