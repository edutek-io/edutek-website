/* eslint-disable @next/next/next-script-for-ga */
/* eslint-disable @next/next/no-img-element */
import Document, { Html, Head, Main, NextScript } from "next/document";
import { GTM_ID, NEXT_PUBLIC_GOOGLE_ANALYTICS, FB_PIXEL_ID } from "../config";

class MyDocument extends Document {
  static async getInitialProps(ctx) {
    const initialProps = await Document.getInitialProps(ctx);

    return { ...initialProps, locale: ctx?.locale || "vi" };
  }
  render() {
    return (
      <Html lang={this.props.__NEXT_DATA__.locale}>
        <Head>
          <meta
            name="keywords"
            content={
              this.props.__NEXT_DATA__.locale === "vi"
                ? "edutek, lms, đào tạo trực tuyến, e-learning, xây dựng khóa học, kinh doanh khóa học, bài tập, bài kiểm tra trắc nghiệm"
                : "edutek, lms, education solution, e-learning, building course, selling courses, exercises, multiple choice tests"
            }
          />
          <meta
            name="news_keywords"
            content={
              this.props.__NEXT_DATA__.locale === "vi"
                ? "edutek, lms, đào tạo trực tuyến, e-learning, xây dựng khóa học, kinh doanh khóa học, bài tập, bài kiểm tra trắc nghiệm"
                : "edutek, lms, education solution, e-learning, building course, selling courses, exercises, multiple choice tests"
            }
          />

          <meta id="metaRobots" name="robots" content="index,follow,all" />
          <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
          <meta name="author" content="EDUTEK" />
          <meta name="RATING" content="GENERAL" />
          <meta name="GENERATOR" content="EDUTEK" />

          {/* <!-- Open Graph data --> */}

          <meta property="og:type" content="website" />
          <meta property="og:site_name" content="EDUTEK" />
          <meta
            property="article:tag"
            content={
              this.props.__NEXT_DATA__.locale === "vi"
                ? "edutek, lms, đào tạo trực tuyến, e-learning, xây dựng khóa học, kinh doanh khóa học, bài tập, bài kiểm tra trắc nghiệm"
                : "edutek, lms, education solution, e-learning, building course, selling courses, exercises, multiple choice tests"
            }
          />
          <meta
            content={
              this.props.__NEXT_DATA__.locale === "vi"
                ? "edutek, lms, đào tạo trực tuyến, e-learning, xây dựng khóa học, kinh doanh khóa học, bài tập, bài kiểm tra trắc nghiệm"
                : "edutek, lms, education solution, e-learning, building course, selling courses, exercises, multiple choice tests"
            }
          />
          <meta property="article:author" content="edutek" />

          <link rel="shortcut icon" href="/favicon.ico" />

          {NEXT_PUBLIC_GOOGLE_ANALYTICS && (
            <>
          <script
            async
            src={`https://www.googletagmanager.com/gtag/js?id=${NEXT_PUBLIC_GOOGLE_ANALYTICS}`}
          />
          <script id="google-analytics" strategy="afterInteractive">
            {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){window.dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${NEXT_PUBLIC_GOOGLE_ANALYTICS}');
              `}
          </script>
            </>
          )}
          {/* <!-- Meta Pixel Code --> */}

          {FB_PIXEL_ID && (
            <>
          <script
            dangerouslySetInnerHTML={{
              __html: `!function(f,b,e,v,n,t,s)
                  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                  n.queue=[];t=b.createElement(e);t.async=!0;
                  t.src=v;s=b.getElementsByTagName(e)[0];
                  s.parentNode.insertBefore(t,s)}(window, document,'script',
                  'https://connect.facebook.net/en_US/fbevents.js');
                  fbq('init', '${FB_PIXEL_ID}');
                  fbq('track', 'PageView');
                  `,
            }}
          />
          <noscript>
            <img
              height="1"
              width="1"
              style={{ display: "none" }}
              src={`https://www.facebook.com/tr?id=${FB_PIXEL_ID}&ev=PageView&noscript=1`}
              alt=""
            />
          </noscript>
            </>
          )}
          {/* <!-- End Meta Pixel Code --> */}
          {GTM_ID && (
            <>
          {/* Google Tag Manager */}
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','${GTM_ID}');`,
            }}
          />
          {/* End Google Tag Manager */}
          {/* Google Tag Manager (noscript) */}
          <noscript
            dangerouslySetInnerHTML={{
              __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
            }}
          />
            </>
          )}
          {/* End Google Tag Manager (noscript) */}
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
