import React, { useEffect } from 'react'
import Container from '../../components/Container/Container'
import 'react-multi-carousel/lib/styles.css';
import useI18n from '../../hook/useI18n'
import { useRouter } from 'next/router';
import Image from 'next/image';
import 'photoswipe/dist/photoswipe.css'
import { Gallery, Item } from 'react-photoswipe-gallery';

export default function Overview() {

  const router = useRouter()
  const { locale } = router

  const overviewImages = [
    {
      imageVi: '/images/home/overview/overview-1-vi.png',
      imageEn: '/images/home/overview/overview-1-en.png',
    },
    {
      imageVi: '/images/home/overview/overview-2-vi.png',
      imageEn: '/images/home/overview/overview-2-en.png',
    },
    {
      imageVi: '/images/home/overview/overview-3-vi.png',
      imageEn: '/images/home/overview/overview-3-en.png',
    },
    {
      imageVi: '/images/home/overview/overview-4-vi.png',
      imageEn: '/images/home/overview/overview-4-en.png',
    },
    {
      imageVi: '/images/home/overview/overview-5-vi.png',
      imageEn: '/images/home/overview/overview-5-en.png',
    },
    {
      imageVi: '/images/home/overview/overview-6-vi.png',
      imageEn: '/images/home/overview/overview-6-en.png',
    },
  ]

  const t = useI18n()
  let isNext = false;

  const animateOnScroll = () => {
    let allChilds = document.querySelector('#overview-container')?.children;
    let headerHeight = document.getElementById("header")?.getBoundingClientRect()?.height;

    const scrollPosition = window.scrollY + headerHeight + 10;
    const overviewPosition = document.getElementById("overview")?.offsetTop

    if (scrollPosition > overviewPosition) {

      allChilds[0].classList.replace("translate-x-full", "translate-x-0")
      allChilds[0].classList.replace("translate-y-full", "translate-y-0")
      allChilds[0].classList.add("delay-100")

      allChilds[1].classList.replace("translate-y-full", "translate-y-0")
      allChilds[1].classList.add("delay-200")

      allChilds[2].classList.replace("translate-y-full", "translate-y-0")
      allChilds[2].classList.replace("translate-x-full", "translate-x-2full")
      allChilds[2].classList.add("delay-300")

      allChilds[3].classList.replace("translate-x-full", "translate-x-2full")
      allChilds[3].classList.add("delay-400")

      allChilds[5].classList.replace("translate-x-full", "translate-x-0")
      allChilds[5].classList.add("delay-500")
      isNext = true
      setTimeout(() => {
        allChilds[0].classList.remove("delay-100")
        allChilds[1].classList.remove("delay-200")
        allChilds[2].classList.remove("delay-300")
        allChilds[3].classList.remove("delay-400")
        allChilds[5].classList.remove("delay-500")
      }, [1000])
    }

  }

  useEffect(() => {
    let intervalId = setInterval(() => {
      onNext()
    }, 6000)

    return () => clearInterval(intervalId)
  }, [])

  useEffect(() => {
    window.addEventListener("scroll", animateOnScroll, {passive: true})

    return () => window.removeEventListener('scroll', animateOnScroll);
  }, [])

  const onNext = () => {
    if (isNext) {
      window.removeEventListener("scroll", animateOnScroll);
      var fragment = document.createDocumentFragment()
      var allChilds = document.querySelector('#overview-container')?.children;
      allChilds[0].classList.replace("translate-x-0", "translate-x-full")

      allChilds[1].classList.replace("translate-x-full", "translate-x-2full")
      allChilds[2].classList.replace("translate-y-0", "translate-y-full")
      allChilds[3].classList.replace("translate-x-2full", "translate-x-full")
      allChilds[4].classList.replace("translate-x-full", "translate-x-0")
      allChilds[5].classList.replace("translate-y-full", "translate-y-0")

      setTimeout(() => {
        fragment?.appendChild(allChilds[5])
        document.querySelector('#overview-container')?.prepend(fragment)
      }, 1000)
    }
  }


  return (
    <div className="w-full" id="overview">
      <div
        style={{
          width: "100%",
        }}
        className="relative flex flex-col items-center justify-center"
      >
        <div className={"sm:block hidden"}>
          <Image src={'/images/home/overview/background.webp'} layout="fill" objectFit="cover" objectPosition="center" quality={100} alt={"edutek-overview-background"} />
        </div>
        <div className={"sm:hidden block"}>
          <Image src={'/images/home/overview/background-mobile.webp'} layout="fill" objectFit="cover" objectPosition="center" quality={100} alt={"edutek-overview-background"} />
        </div>
        <Container className="md:py-24 py-10 text-center text-white z-1">
          <p className="lg:text-40 md:text-3xl text-2xl font-bold mb-4">
            {t.overview.title}
          </p>
          <p className="lg:px-40 lg:text-md md:text-sm-md text-sm">
            {t.overview.subTitle}
          </p>
        </Container>

        <div className="max-w-screen-2xl mx-auto w-full flex flex-col items-center relative">
          <div className="absolute bottom-0">
            <div className="relative xl:w-[1200px] xl:h-[768px] lg:w-[1024px] lg:h-[655px] md:w-[768px] md:h-[492px] w-[375px] h-[240px]">
              <Image src="/images/home/overview/shadow.png" alt="shadow" layout="fill" objectFit="cover" />
            </div>
          </div>
          <div className="z-5 lg:w-[1090px] lg:h-[530px] h-[414px] w-[854px] absolute lg:-top-12 top-3 transform left-1/2 ml-1 -translate-x-1/2" id="overview-container">
            <Gallery>
              {
                overviewImages.map((item, index) => {
                  const srcImage = locale === 'en' ? item.imageEn : item.imageVi;
                  return (
                    <Item
                      key={index}
                      original={srcImage}
                      thumbnail={srcImage}
                      width="1024"
                      height="595"
                    >
                      {({ ref, open }) => (
                        <div ref={ref} onClick={open} className="w-1/3 h-1/2 p-6 absolute translate-y-full translate-x-full transition ease-linear duration-700 hover:scale-125 cursor-pointer">
                          <div className={"relative lg:w-[315px] lg:h-[217px] w-[237px] h-[163px]"}>
                            <Image src={srcImage} alt="overview" className="rounded-lg" objectFit='cover' layout="fill" />
                          </div>
                        </div>
                      )}
                    </Item>
                  )
                })
              }
            </Gallery>
          </div>
          <div className="lg:w-96 lg:h-96 mt-60 w-72 h-72 relative z-1">
            <div className="lg:w-[384px] lg:h-[335px] w-[288px] h-[251px]  relative z-1">
              <Image src="/images/home/overview/laptop.png" alt="laptop" objectFit='cover' layout="fill" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
