import React from 'react'
import Container from '../../components/Container/Container'
import Button from '../../components/Button/Button'
import useI18n from '../../hook/useI18n'
import{ useRouter } from 'next/router';
import Image from "next/image";
import { URL_TRY_IT_FOR_FREE } from '../../config'

export default function Banner() {
    const router = useRouter()
    const t = useI18n()

    return (
        <div
            id="home"
            className='lg:pt-20 relative'
        >
            <div className="sm:block hidden">
                <Image src={'/images/home/banner.webp'} layout="fill" objectFit="cover" objectPosition="left" quality={100} alt={"edutek-banner"} />
            </div>
            <div className={"sm:hidden block"}>
                <Image src={'/images/home/banner-mobile.webp'} layout="fill" objectFit="cover" objectPosition="left" quality={100} alt={"edutek-banner"} priority />
            </div>
            <Container>
                <div className="py-24 lg:w-3/5 md:w-4/5 w-full relative">
                    <div className="lg:text-6xl md:text-5xl text-4xl font-bold text-white uppercase mb-10 lg:pr-10 z-1 whitespace-pre-line">
                        <p>{t.banner.title}</p>
                    </div>

                    <h2 className="lg:text-4xl md:text-2xl text-lg text-white mb-10 lg:pr-5">
                        {t.banner.subTitle}
                    </h2>

                    <div className="flex items-center w-4/5">
                        <h3 className="text-white text-justify border-l-8 pl-8 border-white sm:text-md text-sm-md">
                            {t.banner.content}
                        </h3>
                    </div>

                    <Button
                    onClick={() => {
                        window.open(URL_TRY_IT_FOR_FREE, '_blank', 'noopener')
                    }}
                    className="px-12 py-3 bg-white mt-12 sm:text-lg text-md">
                        {t["Start Free"]}
                    </Button>
                </div>
            </Container>
        </div>
    )
}
