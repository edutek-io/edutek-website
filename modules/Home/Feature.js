import React from 'react'
import FeatureCard from '../../components/Card/FeatureCard'
import Container from '../../components/Container/Container'
import Zoom from 'react-reveal/Zoom';
import useI18n from '../../hook/useI18n'

export default function Feature() {
    const i = useI18n()

    const content = [
        {
            icon: '/images/icon/Mask.svg',
            title: i.feature.feature1.title,
            content: i.feature.feature1.content,
        },
        {
            icon: '/images/icon/Mask-1.svg',
            title: i.feature.feature2.title,
            content: i.feature.feature2.content,
        },
        {
            icon: '/images/icon/Mask-2.svg',
            title: i.feature.feature3.title,
            content: i.feature.feature3.content,
        },
        {
            icon: '/images/icon/Mask-3.svg',
            title: i.feature.feature4.title,
            content: i.feature.feature4.content,
        },
        {
            icon: '/images/icon/Mask-4.svg',
            title: i.feature.feature5.title,
            content: i.feature.feature5.content,
        },
        {
            icon: '/images/icon/Mask-5.svg',
            title: i.feature.feature6.title,
            content: i.feature.feature6.content,
        },
        {
            icon: '/images/icon/Mask-6.svg',
            title: i.feature.feature7.title,
            content: i.feature.feature7.content,
        },
        {
            icon: '/images/icon/Mask-7.svg',
            title: i.feature.feature8.title,
            content: i.feature.feature8.content,
        },
    ]

  return (
    <Container className="py-24">
        <div className="text-center mb-10 text-gray1">
            <h4 className="lg:text-40 md:text-3xl text-2xl font-bold mb-4 ">
                {i.feature.title}
            </h4>
            <p className="lg:w-1/2 w-full lg:px-0 px-5 mx-auto lg:text-md md:text-sm-md text-sm">
               {i.feature.subTitle}
            </p>
        </div>
        <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-7">
            {
                content.map((item,index) => {
                    return (
                        <Zoom key={index}>
                            <FeatureCard item={item} key={index} />
                        </Zoom>
                    )
                })
            }
        </div>
    </Container>
  )
}
