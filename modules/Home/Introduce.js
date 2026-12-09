import React from 'react'
import Container from '../../components/Container/Container'
import IntroCard from '../../components/Card/IntroCard'
import Flip from 'react-reveal/Flip'
import useI18n from '../../hook/useI18n'

export default function Introduce() {

    const t = useI18n()

    const intro = [
        {
            icon: '/images/home/setting.svg',
            title: t.introduce.introduce1.title,
            content: t.introduce.introduce1.content
        },
        {
            icon: '/images/home/pen.svg',
            title: t.introduce.introduce2.title,
            content: t.introduce.introduce2.content
        },
        {
            icon: '/images/home/group.svg',
            title: t.introduce.introduce3.title,
            content: t.introduce.introduce3.content
        }
    ]

    return (
        <Container className="py-24 text-center text-gray1">
            <div className="mb-10">
                <h4 className="lg:text-40 md:text-3xl text-2xl font-bold mb-2.5">
                    {t.introduce.title}
                </h4>
                <p className="lg:text-md md:text-sm-md text-sm">
                    {t.introduce.subTitle}
                </p>
            </div>

            <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-10">
                {
                    intro.map((item,index) => (
                        <Flip key={index} left>
                            <IntroCard icon={item.icon} title={item.title} content={item.content} key={index} />
                        </Flip>
                    ))
                }
            </div>
        </Container>

    )
}
