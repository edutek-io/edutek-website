import '../styles/globals.scss'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {ROUTE_LAYOUT, ROUTE_HEADER_BACKGROUND, ROUTE_SEO, ROUTE_NEWS_LAYOUT} from '../constants/index';
import LandingLayout from '../components/LandingLayout/LandingLayout';
import Router, { useRouter } from 'next/router';
import Error from "next/error";
import {
  NEXT_PUBLIC_WEBSITE_URL,
} from '../config/index';
import { QueryCache, QueryClient, QueryClientProvider } from '@tanstack/react-query';

import Head from "next/head";
import App from 'next/app'
import {GTMPageView} from "../utils/gtm";
import HotlinePhone from "../components/Button/HotlinePhone";
import { useEffect, useState } from "react";
import MessengerChat from "../components/Button/MessengerChat";

function MyApp({ Component, pageProps, locale }) {
  const { pathname } = useRouter();


  // Initiate GTM
  useEffect(() => {
    const handleRouteChange = (url) => GTMPageView(url);
    Router.events.on('routeChangeComplete', handleRouteChange);
    return () => {
      Router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, []);

  const handleLayout = () => {
    if (ROUTE_LAYOUT.indexOf(pathname) !== -1) {
      return (
        <LandingLayout>
          <Component {...pageProps} />
        </LandingLayout>
      )
    }
    else if (ROUTE_HEADER_BACKGROUND.indexOf(pathname) !== -1) {
      return (
        <LandingLayout
          headerHasBackground
          className="lg:mt-[80px] mt-[64px]"
        >
           <Component {...pageProps} />
        </LandingLayout>
      )
    } else if (ROUTE_NEWS_LAYOUT.indexOf(pathname) !== -1) {
      return (
          <LandingLayout
              headerHasBackground
              className="lg:mt-[80px] mt-[64px]"
              showMapFooter={false}
              footerClassName={"bg-[#e7e7e7] mt-8"}
          >
            <div
                style={{
                  minHeight: 'calc(100vh - 80px)'
                }}
            >
              <Component {...pageProps} />
            </div>
          </LandingLayout>
      )
    }
    else {
      return <Error statusCode={404} title="This page could not be found" />
    }
  }

    const queryClient =             new QueryClient({
            defaultOptions: {
                queries: {
                    refetchOnWindowFocus: false,
                    // keepPreviousData: true,
                    // staleTime: Number.POSITIVE_INFINITY,
                },
            },
            queryCache: new QueryCache(),
        })
    ;

  return (<QueryClientProvider client={queryClient}>
               <>
                <Head>
                  <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
                  {ROUTE_SEO.indexOf(pathname) === -1 && (
                      <>
                        <title>{locale === 'vi' ? 'Edutek - Nền tảng đào tạo trực tuyến cho doanh nghiệp, trường học' : 'Edutek - Online training solutions for Enterprises, Training Centers, Schools'}</title>
                        <meta property="og:title" content={locale === 'vi' ? 'Edutek - Đào tạo trực tuyến dành cho doanh nghiệp, trường học' : 'Edutek - Online training for businesses, schools'} />

                        <meta property="og:url" content={locale === 'vi' ? 'https://edutek.io/' : 'https://edutek.io/en' } />

                        <meta name="description" content={locale === 'vi' ? 'Tiết kiệm 50% chi phí & thời gian đào tạo, đo lường kết quả, tương tác trực tiếp, cá nhân hoá trải nghiệm học tập, linh hoạt và hiệu quả' : 'Save 50% training cost & time, results measurement, direct interation, personalized academic experience, flexibility and efficient'} />
                        <meta property="og:description" content={locale === 'vi' ? 'Tiết kiệm 50% chi phí & thời gian đào tạo, đo lường kết quả, tương tác trực tiếp, cá nhân hoá trải nghiệm học tập, linh hoạt và hiệu quả' : 'Save 50% training cost & time, results measurement, direct interation, personalized academic experience, flexibility and efficient'} />

                        <meta property="og:image" content={`${NEXT_PUBLIC_WEBSITE_URL}/images/edutek-thumbnail.png`} />
                        <meta property="og:image:width" content="290" />
                        <meta property="og:image:height" content="290" />
                        <meta property="og:image" content={`${NEXT_PUBLIC_WEBSITE_URL}/images/edutek-thumbnail.png`} />
                        <meta property="og:image:alt" content="Edutek" />
                      </>
                  )}
                </Head>
                {handleLayout()}
                <HotlinePhone />
                <MessengerChat />
                <ToastContainer autoClose={3000} />
              </>
  </QueryClientProvider>)
}

export default MyApp

MyApp.getInitialProps = async (ctx) => {
  const initialProps = await App.getInitialProps(ctx)

  return { ...initialProps, locale: ctx.router.locale || 'vi' }
}
