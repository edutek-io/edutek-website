import classnames from 'classnames'
import React from 'react'
import Container from '../../components/Container/Container'
import useI18n from '../../hook/useI18n'
import Image from 'next/image';

export default function Solution() {

  const t = useI18n()

  const content = [
    {
      title: t.solution.solution1.title,
      content: t.solution.solution1.content,
    },
    {
      title: t.solution.solution2.title,
      content: t.solution.solution2.content,
    },
    {
      title: t.solution.solution3.title,
      content: t.solution.solution3.content,
    },
    {
      title: t.solution.solution4.title,
      content: t.solution.solution4.content,
    },
    {
      title: t.solution.solution5.title,
      content: t.solution.solution5.content,
    },
  ]

  return (
    <div
      className="relative"
    >
      <div className="sm:block hidden">
        <Image src={'/images/home/solution.webp'} layout="fill" objectFit="cover" objectPosition="center" quality={100} alt={"edutek-solution-background"} />
      </div>
      <div className="sm:hidden block">
        <Image src={'/images/home/solution-mobile.webp'} layout="fill" objectFit="cover" objectPosition="center" quality={100} alt={"edutek-solution-background"} />
      </div>
      <Container className="px-10 py-24 flex lg:flex-row flex-col">
        <div className="lg:w-1/2 w-full z-1">
          <p className="lg:text-40 md:text-3xl text-2xl text-gray1 mb-2.5 font-bold">{t.solution.title}</p>

          <p className="text-primary font-bold mb-5 sm:text-md text-sm-md">
            {t.solution.subTitle}
          </p>

          <p className="text-primary font-bold mb-5 sm:text-xl text-md">
            {t.solution.edutekWillHelpYou}
          </p>
          {
            content.map((item, index) => {
              return (
                <div className="mb-10 flex items-start" key={index}>
                  <div>
                    <div className={classnames("w-[30px] h-[30px] relative",{"drop-shadow-icon": index === 0})}>
                      <Image src="/images/home/edutek-icon-small-2.svg" layout="fill" objectFit="cover" alt="icon" />
                    </div>
                  </div>
                  <div className="lg:ml-8 md:ml-4 ml-2">
                    <p key={index} className="sm:text-lg text-sm-md">
                      <strong>
                        {item.title}
                      </strong>
                      {item.content}
                    </p>
                  </div>
                </div>
              )
            })
          }
        </div>
        <div className="lg:w-1/2 w-full flex items-end justify-center">
          <div className="xl:w-[548px] xl:h-[402px] lg:w-[472px] lg:h-[346px] md:w-[548px] md:h-[402px] w-[295px] h-[216px] relative">
            <Image src="/images/home/mockup.png" alt="mockup" objectFit='cover' layout="fill" loading="lazy" />
          </div>
        </div>
      </Container>
    </div>
  )
}
