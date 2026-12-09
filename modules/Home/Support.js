import React from 'react'
import Container from '../../components/Container/Container'
import useI18n from '../../hook/useI18n'
import Image from 'next/image'

export default function Support() {

    const t = useI18n()

    const content = [
        {
            title: t.support.support1.title,
            content: t.support.support1.content,
        },
        {
            title: t.support.support2.title,
            content: t.support.support2.content,
        },
        {
            title: t.support.support3.title,
            content: t.support.support3.content,
        }
    ]

    return (
        <div
            className="relative"
        >
           <div className="sm:block hidden">
               <Image src={'/images/home/support.webp'} layout="fill" objectFit="cover" objectPosition="center" quality={100} alt={"edutek-support-background"} />
           </div>
            <div className="sm:hidden block">
                <Image src={'/images/home/support-mobile.webp'} layout="fill" objectFit="cover" objectPosition="center" quality={100} alt={"edutek-support-background"} />
            </div>
            <Container className="flex lg:flex-row flex-col justify-center px-10 py-24 z-1" >
                <div className="xl:mr-24 lg:w-2/5 w-full mr-5 z-1">
                    <div className="xl:w-[264px] xl:h-[264px] lg:w-52 lg:h-52 w-40 h-40 relative">
                        <Image src="/images/home/edutek-icon.svg" alt="logo" layout="fill" objectFit='cover' />
                    </div>
                    <p className="xl:whitespace-pre-line lg:text-6xl md:text-5xl text-4xl font-bold text-white mt-9 lg:mb-0 mb-5">
                        {t.support.sologan}
                    </p>
                </div>

                <div className="w-full lg:w-3/5 text-white z-1">
                    {/*<p className="lg:text-40 md:text-2xl text-xl text-white lg:mb-2.5 mb-5 font-bold">*/}
                    {/*   {t.support.title}*/}
                    {/*</p>*/}
                    <p className="lg:text-2xl md:text-xl text-md sm:mb-20 mb-10">
                        {t.support.title}
                    </p>
                    {
                        content.map((item, index) => {
                            return (
                                <div className="mb-10 flex items-start" key={index}>
                                    <div>
                                        <div className="w-[30px] h-[30px] relative">
                                            <Image src="/images/home/edutek-icon-small.svg" alt="icon" layout="fill" objectFit="cover" />
                                        </div>
                                    </div>
                                    <div className="sm:ml-8 ml-4">
                                        <p key={index} className="sm:text-md text-sm-md">
                                            <span className="sm:text-xl text-md font-bold">
                                                {item.title}
                                            </span>
                                             {item.content}
                                        </p>
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
            </Container>
        </div>
    )
}
